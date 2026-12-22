'use client';

// Draws a playing <video> into a WebGL2 canvas with a sharper upscale than the
// browser's bilinear scaling: Catmull-Rom (bicubic) sampling plus a contrast-aware
// sharpen. On screens much taller than the video it fits the whole frame
// ("contain") over a blurred, dimmed copy instead of cropping. The <video> element
// stays in the page underneath (it keeps decoding and is the fallback when WebGL2
// is missing); this canvas sits on top of it.

import { useEffect, useRef, type RefObject } from 'react';

type Fit = 'auto' | 'cover' | 'contain';

type Props = {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Only draws while true (e.g. while the player is on screen). */
  active: boolean;
  fit?: Fit;
  /** 0 = plain bicubic, 1 = strong. */
  sharpen?: number;
  className?: string;
  onSupport?: (supported: boolean) => void;
};

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexSize;
uniform vec2 uView;
uniform float uFit;
uniform float uSharp;
out vec4 outColor;

vec3 catmullRom(vec2 uv) {
  vec2 samplePos = uv * uTexSize;
  vec2 t1 = floor(samplePos - 0.5) + 0.5;
  vec2 f = samplePos - t1;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (t1 - 1.0) / uTexSize;
  vec2 t3 = (t1 + 2.0) / uTexSize;
  vec2 t12 = (t1 + w2 / w12) / uTexSize;
  vec3 r = vec3(0.0);
  r += textureLod(uTex, vec2(t0.x, t0.y), 0.0).rgb * w0.x * w0.y;
  r += textureLod(uTex, vec2(t12.x, t0.y), 0.0).rgb * w12.x * w0.y;
  r += textureLod(uTex, vec2(t3.x, t0.y), 0.0).rgb * w3.x * w0.y;
  r += textureLod(uTex, vec2(t0.x, t12.y), 0.0).rgb * w0.x * w12.y;
  r += textureLod(uTex, vec2(t12.x, t12.y), 0.0).rgb * w12.x * w12.y;
  r += textureLod(uTex, vec2(t3.x, t12.y), 0.0).rgb * w3.x * w12.y;
  r += textureLod(uTex, vec2(t0.x, t3.y), 0.0).rgb * w0.x * w3.y;
  r += textureLod(uTex, vec2(t12.x, t3.y), 0.0).rgb * w12.x * w3.y;
  r += textureLod(uTex, vec2(t3.x, t3.y), 0.0).rgb * w3.x * w3.y;
  return max(r, 0.0);
}

vec2 mapUv(vec2 frag, float scale) {
  vec2 disp = uTexSize * scale;
  vec2 uv = (frag - (uView - disp) * 0.5) / disp;
  return vec2(uv.x, 1.0 - uv.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float sCover = max(uView.x / uTexSize.x, uView.y / uTexSize.y);
  float sContain = min(uView.x / uTexSize.x, uView.y / uTexSize.y);
  vec2 uv = mapUv(frag, mix(sCover, sContain, uFit));
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) {
    vec2 bg = mapUv(frag, sCover);
    outColor = vec4(textureLod(uTex, bg, 5.5).rgb * 0.42, 1.0);
    return;
  }
  vec3 c = catmullRom(uv);
  vec2 px = 1.0 / uTexSize;
  vec3 n = textureLod(uTex, uv + vec2(0.0, px.y), 0.0).rgb;
  vec3 s = textureLod(uTex, uv - vec2(0.0, px.y), 0.0).rgb;
  vec3 e = textureLod(uTex, uv + vec2(px.x, 0.0), 0.0).rgb;
  vec3 w = textureLod(uTex, uv - vec2(px.x, 0.0), 0.0).rgb;
  vec3 blur = (n + s + e + w) * 0.25;
  vec3 mn = min(min(n, s), min(e, w));
  vec3 mx = max(max(n, s), max(e, w));
  // Back the sharpening off on already-hard edges so it does not ring.
  float contrast = max(max(mx.r - mn.r, mx.g - mn.g), mx.b - mn.b);
  float amount = uSharp * (1.0 - smoothstep(0.18, 0.6, contrast));
  vec3 col = clamp(c + (c - blur) * amount, mn * 0.9, mx * 1.1 + 0.02);
  outColor = vec4(col, 1.0);
}`;

export default function SharpVideo({ videoRef, active, fit = 'auto', sharpen = 0.6, className = '', onSupport }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const fitRef = useRef(fit);
  const sharpRef = useRef(sharpen);
  const kickRef = useRef<() => void>(() => {});
  const supportRef = useRef(onSupport);

  useEffect(() => {
    activeRef.current = active;
    fitRef.current = fit;
    sharpRef.current = sharpen;
    supportRef.current = onSupport;
    kickRef.current();
  }, [active, fit, sharpen, onSupport]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) {
      supportRef.current?.(false);
      return;
    }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      supportRef.current?.(false);
      return;
    }
    supportRef.current?.(true);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const uTexSize = gl.getUniformLocation(prog, 'uTexSize');
    const uView = gl.getUniformLocation(prog, 'uView');
    const uFit = gl.getUniformLocation(prog, 'uFit');
    const uSharp = gl.getUniformLocation(prog, 'uSharp');
    gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);

    let raf = 0;
    let hasFrame = false;
    let dirty = true;
    let lastTime = -1;
    let vfcHandle = 0;
    let vfcVideo: HTMLVideoElement | null = null;
    const onVideoFrame = () => {
      dirty = true;
      armVfc();
    };
    const armVfc = () => {
      const v = videoRef.current;
      if (v && 'requestVideoFrameCallback' in v) {
        vfcVideo = v;
        vfcHandle = v.requestVideoFrameCallback(onVideoFrame);
      }
    };
    armVfc();

    // The canvas size comes from a ResizeObserver: reading clientWidth in the frame loop
    // would force a style and layout pass on every frame the video plays.
    let cssW = canvas.clientWidth;
    let cssH = canvas.clientHeight;
    const ro = new ResizeObserver(([entry]) => {
      cssW = entry.contentRect.width;
      cssH = entry.contentRect.height;
      kickRef.current();
    });
    ro.observe(canvas);

    const draw = () => {
      raf = 0;
      const v = videoRef.current;
      if (!activeRef.current || !v) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        dirty = true;
      }
      if (v.readyState >= 2 && v.videoWidth > 0) {
        if (v.currentTime !== lastTime) dirty = true;
        if (dirty) {
          lastTime = v.currentTime;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
          gl.generateMipmap(gl.TEXTURE_2D);
          hasFrame = true;
          const mode = fitRef.current;
          const contain = mode === 'contain' || (mode === 'auto' && w / h < 1.25);
          gl.viewport(0, 0, w, h);
          gl.uniform2f(uTexSize, v.videoWidth, v.videoHeight);
          gl.uniform2f(uView, w, h);
          gl.uniform1f(uFit, contain ? 1 : 0);
          gl.uniform1f(uSharp, sharpRef.current);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          dirty = false;
          canvas.dataset.ready = 'true';
        }
      } else if (!hasFrame) canvas.dataset.ready = 'false';
      raf = requestAnimationFrame(draw);
    };
    kickRef.current = () => {
      dirty = true;
      if (!raf && activeRef.current) raf = requestAnimationFrame(draw);
    };
    kickRef.current();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      if (vfcVideo && 'cancelVideoFrameCallback' in vfcVideo) vfcVideo.cancelVideoFrameCallback(vfcHandle);
      kickRef.current = () => {};
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [videoRef]);

  return <canvas ref={canvasRef} data-ready="false" className={`pointer-events-none ${className}`} aria-hidden />;
}
