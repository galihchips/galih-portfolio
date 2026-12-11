import Link from "next/link";
import { site } from "@/lib/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="eyebrow">Available for the next conversation</p>
        <h2>Let’s talk about frontend engineering and payment products.</h2>
      </div>
      <div className="footer-actions">
        <Link className="button button-teal" href="/contact">Contact me</Link>
        <Link className="button button-outline" href={site.resumePage}>View résumé</Link>
      </div>
      <p className="footer-meta">© {new Date().getFullYear()} {site.name} · {site.location} · Open to international relocation</p>
    </footer>
  );
}
