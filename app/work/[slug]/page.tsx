import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseEvidenceGallery } from "@/components/case-evidence-gallery";
import { CharacterIllustration } from "@/components/character-illustration";
import { caseEvidence } from "@/lib/case-evidence";
import { projects, site } from "@/lib/portfolio-data";

const caseStudies = projects.filter((project) => project.caseStudy);
export function generateStaticParams() { return caseStudies.map((project) => ({ slug: project.slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project || !project.caseStudy) notFound();
  return <>
    <section className="container case-hero">
      <div className="case-hero-copy">
        <Link className="back-link" href="/work">Back to work</Link>
        <p className="eyebrow">Case study · {project.category}</p>
        <h1>{project.name}</h1>
        <p className="case-intro">{project.summary}</p>
        {project.caseStudy.outcome && (
          <aside className="case-copy-card case-outcome" aria-labelledby="case-outcome-title">
            <h2 id="case-outcome-title">Outcome</h2>
            <p>{project.caseStudy.outcome}</p>
          </aside>
        )}
        <ul className="tag-list" aria-label="Tech stack">
          {project.technologies.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
        </ul>
      </div>
      <CharacterIllustration page="work" />
    </section>
    <CaseEvidenceGallery evidence={caseEvidence[project.slug]} />
    <section className="container case-column section">
      <div className="case-content"><CaseSection title="Context" items={project.caseStudy.context} /><CaseSection title="Contribution" items={project.caseStudy.contribution} /><CaseSection title="Collaboration" items={project.caseStudy.collaboration ?? []} /></div>
      <div className="case-actions">
        <Link className="button button-teal" href="/contact">Contact me</Link>
        <Link className="button button-outline" href={site.resumePage}>View résumé</Link>
      </div>
    </section>
  </>;
}

function CaseSection({ title, items }: { title: string; items: string[] }) {
  return <article className="case-copy-card"><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>;
}
