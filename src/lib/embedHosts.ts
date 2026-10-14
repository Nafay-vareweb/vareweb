// Third-party players and widgets that blog content may embed in an iframe.
// One list feeds both the HTML sanitizer (src/lib/blocks/sanitize.ts) and
// the dashboards' Content-Security-Policy frame-src (next.config.ts), so an
// embed allowed in a post also previews in the editor.
export const IFRAME_HOSTS = [
  'www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com', 'www.loom.com',
  'www.google.com', 'maps.google.com', 'calendar.google.com', 'docs.google.com', 'open.spotify.com',
  'w.soundcloud.com', 'fast.wistia.net', 'www.tiktok.com', 'www.instagram.com', 'platform.twitter.com',
  'www.facebook.com', 'widgets.leadconnectorhq.com', 'api.leadconnectorhq.com', 'link.msgsndr.com',
] as const;
