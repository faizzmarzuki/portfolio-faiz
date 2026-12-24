/** Figma-style selection outline; the parent must be positioned. */
export function Selection({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <span aria-hidden className={`selection ${className}`}>
      <i /><i /><i /><i />
      {label && <b>{label}</b>}
    </span>
  );
}
