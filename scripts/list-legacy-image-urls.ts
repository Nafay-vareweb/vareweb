// Prints every distinct non-local image URL still referenced by any
// BlogPost (featuredImage, inline <img src>, image-block src), one per
// line. Used to build the manifest for the server-side legacy image
// recovery (see the SSH copy step in the image-migration effort) — not a
// migration script itself.
import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import type { Block } from '../src/lib/blocks/types';

function parseDatabaseUrl(databaseUrl: string) {
  const url = new URL(databaseUrl);
  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    connectionLimit: 5,
  };
}

const prisma = new PrismaClient({ adapter: new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL!)) });

function isLocalUrl(url: string): boolean {
  return url.startsWith('/uploads/');
}

const IMG_SRC_RE = /<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g;

async function main() {
  const posts = await prisma.blogPost.findMany({ select: { featuredImage: true, content: true } });
  const urls = new Set<string>();

  for (const post of posts) {
    if (post.featuredImage && !isLocalUrl(post.featuredImage)) urls.add(post.featuredImage);
    const blocks = (Array.isArray(post.content) ? post.content : []) as Block[];
    for (const block of blocks) {
      if (block.type === 'html') {
        const re = new RegExp(IMG_SRC_RE);
        let m: RegExpExecArray | null;
        while ((m = re.exec(block.html))) {
          if (!isLocalUrl(m[1])) urls.add(m[1]);
        }
      } else if (block.type === 'image' && block.src && !isLocalUrl(block.src)) {
        urls.add(block.src);
      }
    }
  }

  for (const url of urls) console.log(url);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
