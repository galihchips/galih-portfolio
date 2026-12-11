import { CharacterIllustration } from "@/components/character-illustration";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/portfolio-data";

export const metadata = { title: "Selected Work — Galih Wibisono" };

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container illustrated-page-hero">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h1>Selected <em>work.</em></h1>
            <p>Customer payment journeys, payment operations, insurance self-service, personal finance, and social commerce product work.</p>
          </div>
          <CharacterIllustration page="work" />
        </div>
      </section>
      <section className="section">
        <div className="container work-groups">
          <p className="eyebrow">PT IFG Life Insurance — Payment Team</p>
          <div className="project-grid">{projects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          <p className="eyebrow group-label">PT IFG Life Insurance — Customer Apps Team</p>
          <div className="project-grid">{projects.slice(2, 4).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          <p className="eyebrow group-label">PT Sumber Aneka Inovasi</p>
          <div className="project-grid">{projects.slice(4).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>
    </>
  );
}
