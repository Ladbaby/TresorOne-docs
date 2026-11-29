/**
 * Brand marks, resolved from an icon CDN by name.
 *
 * Given a name, the component tries candidate URLs in order:
 *
 *   lobehub/<name>-color.svg    branded full-colour variant
 *   lobehub/<name>.svg
 *   simple/<name>.svg           simple-icons has no -color set
 *
 * The first that responds wins. A new brand is a change at the call site —
 * `<Mark name="somebrand" />` — and nothing more.
 *
 * Some marks are full-colour SVGs, which an <img> shows as intended. Others
 * are single-colour glyphs that would paint black inside an <img> and vanish
 * on a dark background; those are painted as a CSS mask in currentColor so
 * they follow the theme. The mode is detected from the file itself.
 */

import React, {useEffect, useState} from 'react';

/** Icon CDNs in priority order. */
const CDNS = [
  {
    base: 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons',
    hasColorVariant: true,
  },
  {
    base: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons',
    hasColorVariant: false,
  },
];

type Resolved = {
  src: string;
  /** True when the glyph should take the surrounding text colour. */
  mono: boolean;
};

function slugify(name: string): string {
  return name.trim().toLowerCase();
}

function candidateURLs(name: string): string[] {
  const slug = slugify(name);
  const urls: string[] = [];
  for (const cdn of CDNS) {
    if (cdn.hasColorVariant) {
      urls.push(`${cdn.base}/${slug}-color.svg`);
    }
    urls.push(`${cdn.base}/${slug}.svg`);
  }
  return urls;
}

/** Gradients (fill="url(#...)") and hex fills count as colour. */
function isMonochrome(svg: string): boolean {
  const fills = [...svg.matchAll(/fill\s*=\s*"([^"]*)"/gi)].map((m) => m[1].trim().toLowerCase());
  return !fills.some((f) => f !== '' && f !== 'none' && f !== 'currentcolor' && f !== 'inherit');
}

/** Cached per name; the promise is cached so concurrent marks share requests. */
const cache = new Map<string, Promise<Resolved | null>>();

async function resolveMark(name: string): Promise<Resolved | null> {
  const slug = slugify(name);
  if (!slug) {
    return null;
  }
  for (const src of candidateURLs(slug)) {
    try {
      const response = await fetch(src);
      if (!response.ok) {
        continue;
      }
      return {src, mono: isMonochrome(await response.text())};
    } catch {
      // Network error: fall through to the next candidate.
    }
  }
  return null;
}

function loadMark(name: string): Promise<Resolved | null> {
  const key = slugify(name);
  const cached = cache.get(key);
  if (cached) {
    return cached;
  }
  const pending = resolveMark(key);
  cache.set(key, pending);
  return pending;
}

type MarkProps = {
  /** Slug on the CDN, e.g. "claudecode", "codex", "deepseek". */
  name: string;
  className?: string;
  /** Rendered box in px. Keeps layout stable before the icon arrives. */
  size?: number;
  /** Shown only when no CDN has the mark. */
  fallback?: React.ReactNode;
};

/**
 * Renders a brand mark for `name`, or the fallback if no CDN has it.
 * Nothing runs during SSR: the fetch starts in an effect, so there is no
 * hydration mismatch.
 */
export function Mark({name, className, size = 16, fallback = null}: MarkProps): React.ReactElement {
  const [resolved, setResolved] = useState<Resolved | null | undefined>();

  useEffect(() => {
    let cancelled = false;
    setResolved(undefined);
    loadMark(name).then((result) => {
      if (!cancelled) {
        setResolved(result);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [name]);

  const box: React.CSSProperties = {
    display: 'block',
    width: size,
    height: size,
    margin: 0,
    padding: 0,
    lineHeight: 0,
    boxSizing: 'border-box',
    flex: 'none',
  };

  if (resolved === null) {
    if (!fallback) {
      return <span className={className} style={box} aria-hidden="true" />;
    }
    return (
      <span
        className={className}
        style={{...box, display: 'flex', alignItems: 'center', justifyContent: 'center'}}
        aria-hidden="true">
        {fallback}
      </span>
    );
  }

  if (!resolved) {
    return <span className={className} style={box} aria-hidden="true" />;
  }

  if (resolved.mono) {
    return (
      <span
        role="img"
        aria-label={name}
        className={className}
        style={{
          ...box,
          backgroundColor: 'currentColor',
          WebkitMask: `url("${resolved.src}") center / contain no-repeat`,
          mask: `url("${resolved.src}") center / contain no-repeat`,
        }}
      />
    );
  }

  return (
    <img
      src={resolved.src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      loading="lazy"
      className={className}
      style={box}
    />
  );
}