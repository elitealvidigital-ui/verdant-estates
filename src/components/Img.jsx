import manifest from '../data/mediaManifest.json';

/**
 * <img> with an automatic two-size WebP srcset (name-sm.webp for phones,
 * name.webp for larger screens). Widths come from mediaManifest.json, which
 * scripts/fetch-media.mjs writes. Pass `sizes` when the image is not full width.
 */
export default function Img({ src, sizes = '100vw', alt = '', ...rest }) {
  const file = src.split('/').pop();
  const w = manifest[file];
  if (!w) return <img src={src} alt={alt} decoding="async" {...rest} />;
  const small = src.replace(/\.webp$/, '-sm.webp');
  return <img src={src} srcSet={`${small} ${w[1]}w, ${src} ${w[0]}w`} sizes={sizes} alt={alt} decoding="async" {...rest} />;
}
