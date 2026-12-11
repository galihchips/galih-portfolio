export function HeroArt({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`hero-art${compact ? " hero-art-compact" : ""}`}>
      <img
        src="/images/payment-journey-hero.webp"
        alt="Illustration of a customer using a phone beside a payment terminal, with an insurance policy and payment operations dashboard"
        width="1774"
        height="887"
      />
    </div>
  );
}
