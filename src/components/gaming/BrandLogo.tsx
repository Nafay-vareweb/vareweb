import { LOGOS, type LogoId } from './techLogos';

/** A tool's logo drawn in the current text colour. Decorative unless a label is wanted. */
export default function BrandLogo({ id, className = 'h-4 w-4', labelled = false }: { id: LogoId; className?: string; labelled?: boolean }) {
  const logo = LOGOS[id];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...(labelled ? { role: 'img', 'aria-label': logo.title } : { 'aria-hidden': true })}
    >
      <path d={logo.path} />
    </svg>
  );
}
