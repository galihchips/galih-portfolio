import Link from "next/link";
import { CharacterIllustration } from "@/components/character-illustration";
import { site } from "@/lib/portfolio-data";

export const metadata = { title: "Contact — Galih Wibisono" };

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Let’s talk about the <em>work.</em></h1>
          <p>For frontend engineering roles or a conversation about payment products, I’d be glad to hear from you.</p>
        </div>
      </section>
      <section className="container section">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Clear interfaces start with a good conversation.</h2>
            <p>I’m based in {site.location} and open to international relocation.</p>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${site.email}`}>Email me</a>
              <Link className="button button-light" href={site.resumePage}>View résumé</Link>
            </div>
          </div>
          <CharacterIllustration page="contact" />
        </div>
        <dl className="contact-details">
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${site.phoneHref}`}>{site.phone}</a></dd></div>
          <div><dt>Location</dt><dd>{site.location}<br />Open to international relocation</dd></div>
        </dl>
      </section>
    </div>
  );
}
