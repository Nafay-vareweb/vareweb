import { LEGENDS } from '@/components/gaming/legendsData';

// Hall of Legends portraits for the /services/game-development page, found by name in Cloudinary.
//
// To add or replace a portrait, upload an image to the Cloudinary folder
// vareweb/gaming/legends and give the file the legend's name (its id in LEGENDS):
//
//   pac-man, mario, link, samus, ryu, solid-snake, sonic, chun-li, doomguy, lara-croft,
//   cloud, leon, ada-wong, claire, gordon, agent-47, master-chief, dante, kratos, geralt,
//   ellie, aloy, 2b, arthur-morgan
//
// Case, spaces, hyphens and underscores don't matter ("Ada Wong.png" is ada-wong), and
// when a name has several images the newest one wins. Any size or shape works: the image
// is cropped to the 5:7 card around its subject. The page checks again every ten minutes,
// and a legend with no image keeps its emblem art.

const FOLDER = 'vareweb/gaming/legends';

// Crop to the card's shape around the subject, cap the size, and let Cloudinary
// choose the format and quality. The page resizes these by swapping the w_1000 cap
// (legendAt in src/components/gaming/media.ts), so keep that part as it is.
const TRANSFORM = 'c_fill,g_auto,ar_5:7/c_limit,w_1000/f_auto,q_auto:good';

/** Keep in step with `revalidate` in src/app/services/game-development/page.tsx. */
const REVALIDATE_SECONDS = 600;

type Resource = { public_id: string; display_name?: string; resource_type: string; created_at: string; secure_url: string };

/** "Ada Wong.png", "ada_wong" and "ADA-WONG" all become "adawong". */
function nameKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.(avif|webp|png|jpe?g|gif|heic)$/, '')
    .replace(/[^a-z0-9]/g, '');
}

/** The names an upload can go by: its display name (the file name), or its public ID with or without Cloudinary's random suffix. */
function namesOf(r: Resource): string[] {
  const base = r.public_id.slice(r.public_id.lastIndexOf('/') + 1);
  return [r.display_name ?? '', base, base.replace(/_[a-z0-9]{6}$/i, '')];
}

async function listFolder(): Promise<Resource[]> {
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: apiSecret } = process.env;
  if (!cloud || !apiKey || !apiSecret) return [];
  const query = new URLSearchParams({ asset_folder: FOLDER, max_results: '500' });
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/by_asset_folder?${query}`, {
      headers: { Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')}` },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { resources?: Resource[] };
    return body.resources ?? [];
  } catch (err) {
    console.error(`[legend-art] could not list ${FOLDER}:`, err instanceof Error ? err.message : err);
    return [];
  }
}

/** Maps each legend id to the newest image named after it, as a delivery URL cropped for its card. */
export async function legendArt(): Promise<Record<string, string>> {
  const idByKey = new Map(LEGENDS.map((l) => [nameKey(l.id), l.id]));
  const art: Record<string, string> = {};
  const oldestFirst = (await listFolder())
    .filter((r) => r.resource_type === 'image' && r.secure_url?.includes('/image/upload/'))
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
  for (const r of oldestFirst) {
    const id = namesOf(r)
      .map((n) => idByKey.get(nameKey(n)))
      .find((match) => match !== undefined);
    if (id) art[id] = r.secure_url.replace('/image/upload/', `/image/upload/${TRANSFORM}/`);
  }
  return art;
}
