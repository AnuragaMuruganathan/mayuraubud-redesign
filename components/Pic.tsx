import manifest from "@/lib/images.json";

type Name = keyof typeof manifest;
type Box = readonly [string, string]; // [width, height] of the box the image covers

type Props = {
  name: string;
  alt: string;
  /** desktop (>=1024px) box the image covers */
  d: Box;
  /** phone / tablet box the image covers */
  m: Box;
  className?: string;
  priority?: boolean;
  pos?: string;
  fit?: "cover" | "contain";
};

/** Section frame height on desktop (one screen under the header). */
export const H = "(100vh - 76px)";

/**
 * Responsive <img> over pre-built WebP variants in /public/img.
 * next.config has images.unoptimized, so the srcset is ours, not Vercel's optimizer.
 * `sizes` is cover-aware: an image covering a tall box needs max(boxW, boxH × ratio) pixels.
 */
export default function Pic({ name, alt, d, m, className, priority, pos, fit = "cover" }: Props) {
  const meta = manifest[name as Name];
  if (!meta) throw new Error(`Unknown image ${name}`);
  const r = (meta.w / meta.h).toFixed(3);
  const slot = ([w, h]: Box) =>
    fit === "cover" ? `max(${w}, calc(${h} * ${r}))` : `min(${w}, calc(${h} * ${r}))`;
  const sizes = `(min-width: 1024px) ${slot(d)}, ${slot(m)}`;
  const widths = meta.widths;
  const largest = widths[widths.length - 1];
  const srcSet = widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/img/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={largest}
      height={Math.round((largest * meta.h) / meta.w)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={{ objectPosition: pos, objectFit: fit }}
      draggable={false}
    />
  );
}

/** Smallest variant, for CSS backgrounds such as blurred backdrops. */
export const smallest = (name: string) => {
  const meta = manifest[name as Name];
  return `/img/${name}-${meta.widths[0]}.webp`;
};
