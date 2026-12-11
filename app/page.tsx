import Link from "next/link";
import { AirplaneTiltIcon, ArrowRightIcon, BriefcaseIcon, CodeIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { CharacterIllustration } from "@/components/character-illustration";
import { CareerTimeline } from "@/components/career-timeline";
import { ProjectCard } from "@/components/project-card";
import { SkillsGroups } from "@/components/skills-groups";
import { projects, selectedProjects, site } from "@/lib/portfolio-data";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="role-pill">Senior Frontend Engineer · 7+ years · Jakarta, Indonesia</p>
            <h1>
              <span>I build reliable payment </span>
              <span>experiences, from </span>
              <span>customer checkout to </span>
              <em>enterprise operations.</em>
            </h1>
            <p className="home-hero-summary">{site.experience}</p>
            <div className="hero-actions">
              <Link className="button button-teal" href="#work">
                View my work <ArrowRightIcon className="desktop-accent" aria-hidden />
              </Link>
              <Link className="button button-outline" href="/contact">
                <EnvelopeSimpleIcon className="desktop-accent" aria-hidden /> Contact me
              </Link>
            </div>
          </div>
          <CharacterIllustration page="home" />
        </div>
      </section>

      <section className="section home-work" id="work">
        <div className="container">
          <div className="section-heading-row">
            <h2>
              <span className="home-desktop-label">Selected work</span>
              <span className="home-narrow-label">
                <span className="eyebrow">Selected work</span>
                From checkout to operations.
              </span>
            </h2>
            <Link className="text-link" href="/work">See all work</Link>
          </div>
          <div className="project-grid">
            {selectedProjects.map((project) => <ProjectCard key={project.slug} project={project} featured />)}
          </div>
        </div>
      </section>

      <section className="section section-tint home-overview">
        <div className="container two-column">
          <div>
            <h2>
              <span className="home-desktop-label">Career timeline</span>
              <span className="home-narrow-label">
                <span className="eyebrow">Career timeline</span>
                A frontend career across fintech and insurance.
              </span>
            </h2>
            <CareerTimeline />
          </div>
          <div>
            <h2>
              <span className="home-desktop-label">At a glance</span>
              <span className="home-narrow-label">
                <span className="eyebrow">At a glance</span>
                Built for reliable product work.
              </span>
            </h2>
            <dl className="home-glance-summary">
              <div>
                <dt><BriefcaseIcon aria-hidden /> Projects</dt>
                <dd>{projects.map((project) => project.name).join(", ")}</dd>
              </div>
              <div>
                <dt><CodeIcon aria-hidden /> Skills</dt>
                <dd>React, Next.js, TypeScript, React Native, Redux Toolkit, RTK Query, Keycloak, NextAuth.js, OIDC, Docker, Kubernetes YAML</dd>
              </div>
            </dl>
            <div className="home-glance-full"><SkillsGroups /></div>
            <p className="relocation">
              <AirplaneTiltIcon className="desktop-accent" aria-hidden /> Open to international relocation
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
