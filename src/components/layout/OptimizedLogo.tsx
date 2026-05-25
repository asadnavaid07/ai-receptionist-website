/**
 * Optimized Logo Component
 * 
 * Usage:
 * <OptimizedLogo size="small" /> // 32x32 for header
 * <OptimizedLogo size="large" /> // For hero section
 * 
 * To get maximum performance, you should:
 * 1. Create a small logo version: logo-32.webp (32x32)
 * 2. Create a large logo version: logo-256.webp (256x256)
 * 3. Have SVG fallback: logo.svg (scalable)
 */

interface OptimizedLogoProps {
  size?: "small" | "large" | "medium";
  alt?: string;
  className?: string;
}

export const OptimizedLogo = ({
  size = "small",
  alt = "Callacy Logo",
  className = "",
}: OptimizedLogoProps) => {
  const sizes = {
    small: { w: 32, h: 32, className: "w-8 h-8" },
    medium: { w: 64, h: 64, className: "w-16 h-16" },
    large: { w: 256, h: 256, className: "w-64 h-64" },
  };

  const config = sizes[size];

  return (
    <picture>
      {/* WebP with srcset for responsive delivery */}
      <source
        type="image/webp"
        srcSet={`
          /logo-${config.w}.webp 1x,
          /logo-${Math.min(config.w * 2, 512)}.webp 2x
        `.trim()}
        sizes={`(max-width: 640px) ${config.w}px, ${config.w}px`}
      />
      {/* PNG fallback */}
      <source
        type="image/png"
        srcSet={`
          /logo-${config.w}.png 1x,
          /logo-${Math.min(config.w * 2, 512)}.png 2x
        `.trim()}
        sizes={`(max-width: 640px) ${config.w}px, ${config.w}px`}
      />
      {/* Img tag for browser support */}
      <img
        src={`/logo-${config.w}.webp`}
        alt={alt}
        width={config.w}
        height={config.h}
        className={`${config.className} ${className}`}
        loading={size === "small" ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
};

export default OptimizedLogo;
