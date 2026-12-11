import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, StackIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import { caseEvidence } from "@/lib/case-evidence";
import { paymentMethods, type PortfolioProject } from "@/lib/portfolio-data";
import { EvidenceFrame } from "@/components/evidence-frame";

export function ProjectCard({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  const isPwa = project.slug === "pwa-payment";
  const evidence = caseEvidence[project.slug];
  const thumbnail = evidence?.desktop?.[0] ?? evidence?.mobile?.[0];
  const [featuredEvidence] = project.evidence;

  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      {featured && featuredEvidence && (
        <EvidenceFrame label={featuredEvidence.label} aspectRatio={featuredEvidence.aspectRatio} />
      )}
      {!featured && thumbnail && (
        <Image
          className="project-thumbnail"
          src={thumbnail.src}
          alt={thumbnail.alt}
          width={thumbnail.width}
          height={thumbnail.height}
        />
      )}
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
