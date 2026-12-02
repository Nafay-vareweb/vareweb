import { revalidatePath } from 'next/cache';

// Public blog pages refresh on a long timer (see the `revalidate` exports), so
// every write that changes what they show must refresh them right away. Use
// these from every route that creates, edits or deletes posts or authors.

/** After a post is published, edited, unpublished or deleted. Pass every slug it had. */
export function revalidateBlogSurfaces(...slugs: string[]): void {
  revalidatePath('/blog');
  revalidatePath('/blogs');
  revalidatePath('/'); // homepage "From the blog" strip
  revalidatePath('/home-preview');
  revalidatePath('/sitemap.xml');
  revalidatePath('/authors/[slug]', 'page'); // author pages list their posts
  // Every post shows a "recent posts" strip, so a new or removed post changes them all.
  revalidatePath('/blog/[slug]', 'page');
  for (const slug of new Set(slugs)) {
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/blogs/${slug}`);
  }
}

/** After an author's profile changes or is removed (their name/bio appears on posts and cards). */
export function revalidateAuthorSurfaces(): void {
  revalidateBlogSurfaces();
}
