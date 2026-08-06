'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowRight, Sparkles, Star, Rocket, Zap } from 'lucide-react';
import { fbqTrack } from '@/lib/fbpixel';

function CongratulationsTracking() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const eventId = searchParams.get('eid') ?? undefined;
    fbqTrack('Lead', { content_name: '30% Discount Promo' }, eventId);
  }, [searchParams]);

  return null;
}

export default function CongratulationsPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    const colors = ['#7c4dbb','#a78bfa','#ec4899','#f59e0b','#06b6d4','#10b981','#f97316','#e879f9','#60a5fa'];
    type Particle = { x:number;y:number;vx:number;vy:number;color:string;size:number;gravity:number;rotation:number;rotationSpeed:number;opacity:number;shape:'rect'|'circle'|'star' };
    let particles: Particle[] = [];

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (count = 80) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 8;
        particles.push({ x: canvas.width/2 + (Math.random()-0.5)*200, y: canvas.height*0.35, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed - Math.random()*4, color: colors[Math.floor(Math.random()*colors.length)], size: 4+Math.random()*10, gravity: 0.12+Math.random()*0.08, rotation: Math.random()*Math.PI*2, rotationSpeed: (Math.random()-0.5)*0.2, opacity: 1, shape: (['rect','circle','star'] as const)[Math.floor(Math.random()*3)] });
      }
    };

    spawn(120);
    const t1 = setTimeout(()=>spawn(60),800);
    const t2 = setTimeout(()=>spawn(60),1600);

    const drawStar = (cx:number,cy:number,r:number,rot:number) => {
      ctx.beginPath();
      for(let i=0;i<5;i++){
        const a=rot+(i*4*Math.PI)/5-Math.PI/2;
        const ai=rot+((i*4+2)*Math.PI)/5-Math.PI/2;
        if(i===0) ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
        else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
        ctx.lineTo(cx+r*0.4*Math.cos(ai),cy+r*0.4*Math.sin(ai));
      }
      ctx.closePath();
    };

    const animate = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles = particles.filter(p=>p.opacity>0.01);
      particles.forEach(p => {
        p.x+=p.vx; p.y+=p.vy; p.vy+=p.gravity; p.vx*=0.99; p.rotation+=p.rotationSpeed; p.opacity-=0.006;
        ctx.save(); ctx.globalAlpha=Math.max(0,p.opacity); ctx.fillStyle=p.color;
        ctx.translate(p.x,p.y); ctx.rotate(p.rotation);
        if(p.shape==='rect') ctx.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);
        else if(p.shape==='circle'){ctx.beginPath();ctx.arc(0,0,p.size/2,0,Math.PI*2);ctx.fill();}
        else{drawStar(0,0,p.size/2,0);ctx.fill();}
        ctx.restore();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize',resize); clearTimeout(t1); clearTimeout(t2); };
  }, [mounted]);

  return (
    <>
    <Suspense fallback={null}>
      <CongratulationsTracking />
    </Suspense>
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 py-16" style={{background:'linear-gradient(135deg,#0a0612 0%,#1a0a30 40%,#2a1050 70%,#0f0820 100%)'}}>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{zIndex:2}}/>
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{zIndex:1}}>
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-20" style={{background:'radial-gradient(circle,#7c4dbb 0%,transparent 70%)',filter:'blur(80px)',animation:'float-slow 12s ease-in-out infinite'}}/>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-15" style={{background:'radial-gradient(circle,#ec4899 0%,transparent 70%)',filter:'blur(80px)',animation:'float-slow 15s ease-in-out infinite 3s'}}/>
        {mounted && Array.from({length:40}).map((_,i)=>(
          <div key={i} className="absolute rounded-full bg-white" style={{left:`${(i*37+13)%100}%`,top:`${(i*53+7)%100}%`,width:`${1+(i%3)}px`,height:`${1+(i%3)}px`,opacity:0.2+(i%4)*0.1,animation:`star-twinkle ${1.5+(i%3)*0.7}s ease-in-out infinite`,animationDelay:`${(i*0.17)%3}s`}}/>
        ))}
      </div>

      <div className="relative flex flex-col items-center text-center max-w-2xl w-full" style={{zIndex:10}}>
        <div className="relative mb-8" style={{animation:'float 3s ease-in-out infinite'}}>
          <div className="absolute inset-[-20px] rounded-full opacity-30" style={{background:'radial-gradient(circle,#7c4dbb,transparent 70%)',filter:'blur(16px)',animation:'glow-pulse 2s ease-in-out infinite'}}/>
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c4dbb 0%,#a855f7 50%,#ec4899 100%)',boxShadow:'0 0 60px rgba(124,77,187,0.5),0 0 120px rgba(168,85,247,0.2)'}}>
            <CheckCircle2 className="w-14 h-14 sm:w-20 sm:h-20 text-white" strokeWidth={1.5}/>
          </div>
        </div>

        <div className="mb-3" style={{animation:'slideUp 0.7s ease both 0.2s'}}>
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-vare-purple"/><span className="text-vare-purple text-sm font-bold uppercase tracking-widest">Submission Received</span><Sparkles className="w-5 h-5 text-vare-purple"/>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight mb-2">You&apos;re In! 🎉</h1>
          <div className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight" style={{background:'linear-gradient(135deg,#a855f7,#ec4899,#f59e0b)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>
            30% Discount Claimed!
          </div>
        </div>

        <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-lg mb-10" style={{animation:'slideUp 0.7s ease both 0.4s'}}>
          Our team has received your request and will reach out within 24-48 hours with your exclusive discount code. Get ready to launch your dream project at half the price!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-10" style={{animation:'slideUp 0.7s ease both 0.5s'}}>
          {[
            {icon:Zap,color:'#f59e0b',bg:'rgba(245,158,11,0.1)',border:'rgba(245,158,11,0.25)',label:'Response in 24-48h',sub:'Fast turnaround'},
            {icon:Rocket,color:'#a855f7',bg:'rgba(168,85,247,0.1)',border:'rgba(168,85,247,0.25)',label:'30% OFF Applied',sub:'All services'},
            {icon:Star,color:'#ec4899',bg:'rgba(236,72,153,0.1)',border:'rgba(236,72,153,0.25)',label:'Premium Quality',sub:'Award-winning team'},
          ].map(({icon:Icon,color,bg,border,label,sub})=>(
            <div key={label} className="rounded-2xl p-4 sm:p-5 text-center" style={{background:bg,border:`1px solid ${border}`}}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{background:bg,border:`1px solid ${border}`}}>
                <Icon className="w-5 h-5" style={{color}}/>
              </div>
              <p className="text-white font-bold text-sm mb-0.5">{label}</p>
              <p className="text-white/40 text-xs">{sub}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto" style={{animation:'slideUp 0.7s ease both 0.6s'}}>
          <Link href="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-sm transition-all duration-300 hover:-translate-y-1" style={{background:'linear-gradient(135deg,#7c4dbb,#a855f7,#ec4899)',boxShadow:'0 8px 32px rgba(124,77,187,0.35)'}}>
            <Rocket className="w-4 h-4"/>Back to Homepage<ArrowRight className="w-4 h-4"/>
          </Link>
          <Link href="/services" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-1" style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',color:'rgba(255,255,255,0.8)'}}>
            Explore Services<ArrowRight className="w-4 h-4"/>
          </Link>
        </div>

        <p className="mt-8 text-white/25 text-xs text-center" style={{animation:'slideUp 0.7s ease both 0.7s'}}>
          Check your email inbox &amp; spam folder for a confirmation message from us.
        </p>
      </div>
    </div>
  </>
  );
}
