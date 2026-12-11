import { CharacterIllustration } from "@/components/character-illustration";
import { CareerTimeline } from "@/components/career-timeline";
import { SkillsGroups } from "@/components/skills-groups";
import Link from "next/link";
import { education, site } from "@/lib/portfolio-data";

export const metadata = { title: "About — Galih Wibisono" };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container illustrated-page-hero">
          <div>
            <p className="eyebrow">About</p>
            <h1>Frontend engineering for <em>financial products.</em></h1>
            <p>I’m Galih, a Jakarta-based Senior Frontend Engineer with 7+ years building web and mobile applications in fintech and insurance.</p>
          </div>
          <CharacterIllustration page="about" />
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <div>
            <p className="eyebrow">Career history</p>
            <h2>Complex systems, understandable interfaces.</h2>
            <p className="body-copy">I build customer payment experiences and operations tools with product, backend, and QA teams. My work spans responsive web and mobile products, API-driven workflows, and clear product states.</p>
            <CareerTimeline />
          </div>
          <div>
            <p className="eyebrow">Skills</p>
            <SkillsGroups />
            <div className="education">
              <strong>Education</strong>
              <p>{education.degree}, {education.institution} ({education.dates})</p>
              <p>Open to international relocation</p>
              <Link className="button button-teal" href={site.resumePage}>View résumé</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
