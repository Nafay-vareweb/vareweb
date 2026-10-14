import Image from 'next/image';
import { cn } from '@/lib/utils';
import { optimizableImage } from '@/lib/imageHosts';

// Blog featured images are designed graphics — most carry headline text
// right up to their edges — so they must never be cropped. The old markup
// used object-cover inside boxes whose shape didn't match the image (and,
// on the featured card, whose height followed the text column), which cut
// text off the sides; a hover zoom cropped a further 5%.
//
// Every variant here shows the whole image (object-contain). In fixed-ratio
// frames, a blurred, enlarged copy of the same image fills any letterbox
// space so cards keep a uniform shape without visible bars. Both layers use
// identical src/sizes, so the browser downloads the image once.

interface FrameProps {
  src: string;
  /** Resolved alt text ('' for decorative images). */
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Wrapper classes — set the aspect ratio / rounding here. */
  className?: string;
  /** Subtle backdrop motion on hover, for card links (the image itself never zooms). */
  hoverEffect?: boolean;
}

export function BlogImageFrame({ src, alt, sizes, priority, className, hoverEffect }: FrameProps) {
  const unoptimized = !optimizableImage(src);
  return (
    <div className={cn('relative overflow-hidden bg-gray-100 dark:bg-white/[0.04]', className)}>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={unoptimized}
        className={cn(
          'scale-110 object-cover opacity-70 blur-2xl saturate-150 dark:opacity-50',
          hoverEffect && 'transition-transform duration-700 group-hover:scale-125'
        )}
      />
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={unoptimized} className="relative object-contain" />
    </div>
  );
}

interface FeaturedFigureProps {
  src: string;
  alt: string;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Post-page featured image: rendered at its real aspect ratio when the
 * upload recorded its size (no crop, no layout shift), otherwise inside a
 * 16:9 frame with the full image contained. The caption shows the ALT text
 * visually; it is aria-hidden because screen readers already get the same
 * text from the image's alt attribute.
 */
export function BlogFeaturedFigure({ src, alt, caption, width, height, sizes, priority, className }: FeaturedFigureProps) {
  return (
    <figure className={cn('m-0', className)}>
      {width && height ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          unoptimized={!optimizableImage(src)}
          className="h-auto w-full rounded-xl border border-gray-200 dark:border-white/[0.06]"
        />
      ) : (
        <BlogImageFrame
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className="aspect-video rounded-xl border border-gray-200 dark:border-white/[0.06]"
        />
      )}
      {caption && (
        <figcaption aria-hidden="true" className="mt-3 px-1 text-center text-[13px] leading-relaxed text-black/55 dark:text-white/50">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** alt attribute for a post's featured image ('' when decorative). */
export function featuredAlt(post: { title: string; featuredImageAlt?: string; featuredImageDecorative?: boolean }): string {
  if (post.featuredImageDecorative) return '';
  return post.featuredImageAlt?.trim() || post.title;
}
