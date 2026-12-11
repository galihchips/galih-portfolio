export function EvidenceFrame({ label, aspectRatio, className = "" }: { label: string; aspectRatio: string; className?: string }) {
  return (
    <div className={`evidence-frame ${className}`} style={{ aspectRatio: `var(--evidence-ratio, ${aspectRatio})` }} role="img" aria-label={`${label}: screenshot to add`}>
      <span>Project screenshot</span>
      <small>{label} · screenshot to add</small>
    </div>
  );
}
