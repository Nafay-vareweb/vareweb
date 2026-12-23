// The /services/game-development page's images and reel, hosted on Cloudinary (asset folder vareweb/gaming)
// instead of /public. The URLs are versioned, so browsers and the CDN cache them for
// good: to change one, upload a new version and update its URL here.
//
// Hall of Legends portraits don't need a code change: upload an image named after the
// legend and the page picks it up (see src/lib/server/legendArt.ts).
const CDN = 'https://res.cloudinary.com/np6wf7ks';
const image = (path: string) => `${CDN}/image/upload/${path}`;

/**
 * The same Cloudinary image with a transformation in front, e.g. `cld(url, 'w_640')`.
 * f_auto/q_auto are added, so each browser gets the smallest format it supports.
 */
export function cld(url: string, transform: string): string {
  return url.replace('/image/upload/', `/image/upload/${transform}/f_auto,q_auto/`);
}

/**
 * A Hall of Legends portrait at another width. legendArt() (src/lib/server/legendArt.ts)
 * returns portraits capped at 1000px wide; this swaps that cap, so each card downloads
 * straight from Cloudinary's CDN at the size it is shown.
 */
export function legendAt(src: string, width: number): string {
  return src.replace('/c_limit,w_1000/', `/c_limit,w_${width}/`);
}

const HERO_DAY = image('v1797953234/vareweb/gaming/hero-day.webp');
const HERO_NIGHT = image('v1797953237/vareweb/gaming/hero-night.webp');
// The hero frames are 1920×1032. Portrait screens get a full-height slice around the
// portal (the framing object-position 60% gave before), not a shrunken landscape picture.
const PORTRAIT = 'c_crop,w_620,h_1032,x_780,y_0';
const heroSizes = (src: string) => ({ portrait: cld(src, PORTRAIT), medium: cld(src, 'w_1280'), large: src });

export const GAMING_MEDIA = {
  /** The studio's showreel (1024×576 H.264, 2:55). Cloudinary serves it with CORS, which the WebGL sharpening needs. */
  reel: `${CDN}/video/upload/v1797953620/vareweb/gaming/showreel.mp4`,
  /** The hero's still frame per theme and screen shape; CSS picks one, so only that one downloads. */
  heroStill: { day: heroSizes(HERO_DAY), night: heroSizes(HERO_NIGHT) },
  /**
   * The services menu's preview: the night portal with the castle inside, the builder and the fox
   * in front. A full-height slice centred on the portal, in the panel's tall 1:2 shape (about
   * 210×420 on screen), at 420×840 so it stays sharp on 2× screens.
   */
  menuImage: cld(HERO_NIGHT, 'c_crop,w_516,h_1032,x_928,y_0/w_420'),
  /** 1200×630 JPEG for link previews (og:image). */
  shareImage: HERO_NIGHT.replace('/image/upload/', '/image/upload/c_fill,w_1200,h_630/q_auto,f_jpg/'),
  /** 1024×576 frames from each game's chapter of the reel. */
  posters: {
    wahm: image('v1797953238/vareweb/gaming/posters/wahm.webp'),
    ggc: image('v1797953239/vareweb/gaming/posters/ggc.webp'),
    apesPlanet: image('v1797953241/vareweb/gaming/posters/apes-planet.webp'),
    crazyBattle: image('v1797953241/vareweb/gaming/posters/crazy-battle.webp'),
    beeGames: image('v1797953243/vareweb/gaming/posters/bee-games.webp'),
    kingdomland: image('v1797953244/vareweb/gaming/posters/kingdomland.webp'),
  },
} as const;
