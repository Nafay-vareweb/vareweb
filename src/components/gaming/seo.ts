// Shared by the /gaming layout (meta tags) and page (structured data), so both say the same thing.
import { GAMING_MEDIA } from './media';

export const GAMING_SEO = {
  url: 'https://vareweb.com/gaming',
  /** 65 characters: fits a Google result title. */
  title: 'Game Development Studio: 3D, Mobile & Multiplayer Games | Vareweb',
  /** 158 characters: fits a Google result snippet. */
  description:
    'Game development studio for 3D action, fighting, arcade, multiplayer, mobile and metaverse games in Unreal, Unity and WebGL. Watch our reel and play our game.',
  image: {
    url: GAMING_MEDIA.shareImage,
    width: 1200,
    height: 630,
    alt: 'A glowing purple portal in a voxel world, from the Vareweb game studio page',
  },
} as const;
