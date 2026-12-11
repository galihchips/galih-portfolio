import Link from "next/link";
import { ArrowRightIcon, StackIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import { paymentMethods, type PortfolioProject } from "@/lib/portfolio-data";
import { EvidenceFrame } from "@/components/evidence-frame";

export function ProjectCard({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  const isPwa = project.slug === "pwa-payment";

  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <EvidenceFrame label={project.evidence[0].label} aspectRatio={project.evidence[0].aspectRatio} />
      <div className="project-card-body">
        <div className="project-heading">
          <p className="eyebrow">{project.category}</p>
          <h3>{project.name}</h3>
        </div>
        <p>{project.summary}</p>
        {featured && (
          <div className="project-feature-detail">
            {isPwa ? (
              <>
                <p><StackIcon aria-hidden /> Payment methods ({paymentMethods.length})</p>
                <ul className="tag-list" aria-label="Payment methods">
                  {paymentMethods.map((method) => <li key={method} className="tag">{method}</li>)}
                </ul>
              </>
            ) : (
              <p><UserIcon aria-hidden /> {project.highlights[0]}</p>
            )}
          </div>
        )}
        <p className="project-context">{project.roleContext}</p>
        {project.technologies.length > 0 && (
          <div className="tag-list project-tech" aria-label={`${project.name} technologies`}>
            {project.technologies.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        )}
        {project.caseStudy ? (
          <Link className="text-link" href={`/work/${project.slug}`} aria-label={`View case study for ${project.name}`}>
            View case study {featured && <ArrowRightIcon className="desktop-accent" aria-hidden />}
          </Link>
        ) : (
          <span className="project-note">Case study details are not public.</span>
        )}
      </div>
    </article>
  );
}
