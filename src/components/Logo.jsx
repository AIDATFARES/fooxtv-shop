'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Gold tile with a letter F and a small play triangle (same drawing as public/brand/fooxtv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#e0a93b" />
      <path d="M18 14h28v10H29v8h13v10H29v10H18z" fill="#0b1a14" />
      <path d="M36 44l11 6.5-11 6.5z" fill="#0b1a14" />
    </svg>
  );
}

/** FooxTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="FooxTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Foox</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
