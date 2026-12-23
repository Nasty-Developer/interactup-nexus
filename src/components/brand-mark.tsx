/**
 * The original InteractUp symbol, masked from the brand artwork so it paints in
 * currentColor. No white plate, crisp at any size, and it follows the theme.
 * Give it a sized wrapper, or pass `size` for a fixed square.
 */
export function BrandMark({
  size,
  className = "",
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={`brand-mark block h-full w-full shrink-0 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const })}
    />
  );
}
