import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { legendArt } from '@/lib/server/legendArt';
import { LEGENDS } from '@/components/gaming/legendsData';
import { legendAt } from '@/components/gaming/media';

process.env.CLOUDINARY_CLOUD_NAME = 'demo-cloud';
process.env.CLOUDINARY_API_KEY = 'key';
process.env.CLOUDINARY_API_SECRET = 'secret';

type Upload = { public_id: string; display_name?: string; created_at: string; resource_type?: string };

const url = (publicId: string) => `https://res.cloudinary.com/demo-cloud/image/upload/v1/${publicId}.jpg`;

/** Serves the folder listing from `uploads`, and records which folders were asked for. */
function mockCloudinary(uploads: Upload[]) {
  const asked: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    asked.push(new URL(String(input)).searchParams.get('asset_folder') ?? '');
    const resources = uploads.map((r) => ({ resource_type: 'image', secure_url: url(r.public_id), ...r }));
    return new Response(JSON.stringify({ resources }), { status: 200 });
  }) as typeof fetch;
  return asked;
}

test('finds legend portraits by file name, however it is written', async () => {
  const asked = mockCloudinary([
    { public_id: 'q8xk2mz1', display_name: 'Ada Wong', created_at: '2026-12-22T10:00:00Z' },
    { public_id: 'kratos_x8k2q1', created_at: '2026-12-22T10:00:00Z' },
    { public_id: 'r4nd0m', display_name: 'MASTER_CHIEF', created_at: '2026-12-22T10:00:00Z' },
    { public_id: 'abc', display_name: '2B.png', created_at: '2026-12-22T10:00:00Z' },
    { public_id: 'zzz', display_name: 'not-a-legend', created_at: '2026-12-22T10:00:00Z' },
  ]);
  const art = await legendArt();
  assert.deepEqual(asked, ['vareweb/gaming/legends']);
  assert.deepEqual(Object.keys(art).sort(), ['2b', 'ada-wong', 'kratos', 'master-chief']);
  assert.equal(
    art['ada-wong'],
    'https://res.cloudinary.com/demo-cloud/image/upload/c_fill,g_auto,ar_5:7/c_limit,w_1000/f_auto,q_auto:good/v1/q8xk2mz1.jpg'
  );
  // The page asks Cloudinary for each card's shown size by swapping the width cap.
  assert.equal(
    legendAt(art['ada-wong'], 128),
    'https://res.cloudinary.com/demo-cloud/image/upload/c_fill,g_auto,ar_5:7/c_limit,w_128/f_auto,q_auto:good/v1/q8xk2mz1.jpg'
  );
});

test('the newest upload for a name wins, and only images count', async () => {
  mockCloudinary([
    { public_id: 'mario_new111', display_name: 'mario', created_at: '2026-12-22T12:00:00Z' },
    { public_id: 'mario_old111', display_name: 'mario', created_at: '2026-12-01T12:00:00Z' },
    { public_id: 'link_video', display_name: 'link', created_at: '2026-12-22T12:00:00Z', resource_type: 'video' },
  ]);
  const art = await legendArt();
  assert.match(art.mario, /mario_new111\.jpg$/);
  assert.equal(art.link, undefined);
});

test('keeps the emblem art when Cloudinary fails', async () => {
  globalThis.fetch = (async () => new Response('nope', { status: 500 })) as typeof fetch;
  const quiet = console.error;
  console.error = () => {};
  try {
    assert.deepEqual(await legendArt(), {});
  } finally {
    console.error = quiet;
  }
});

test('the upload guide lists every preset name', () => {
  const guide = readFileSync('src/lib/server/legendArt.ts', 'utf8').split('\nconst FOLDER')[0];
  for (const { id } of LEGENDS) assert.match(guide, new RegExp(`[\\s,]${id}[,\\s]`), `${id} is missing from the list`);
});
