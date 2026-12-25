/** Small AVIF first, WebP for older browsers. Files live in public/images. */
export default function Picture({ name, widths, width, height, alt, sizes, ...rest }) {
  const set = (type) => widths.map((size) => `/images/${name}-${size}.${type} ${size}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`/images/${name}-${widths[0]}.webp`} srcSet={set('webp')} sizes={sizes} width={width} height={height} alt={alt} decoding="async" {...rest} />
    </picture>
  );
}
