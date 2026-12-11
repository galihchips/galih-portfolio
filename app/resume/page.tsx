import type { Metadata } from "next";
import Link from "next/link";
import { CharacterIllustration } from "@/components/character-illustration";
import { career, education, projects, site, skillGroups } from "@/lib/portfolio-data";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Résumé — Galih Wibisono",
  description: "Professional experience, skills, and education for Galih Wibisono, Senior Frontend Engineer.",
};

export default function ResumePage() {
  return (
    <article className={styles.resume}>
      <header className={styles.header}>
        <div>
          <p className="eyebrow">Résumé</p>
          <h1>{site.name}</h1>
          <p className={styles.headline}>{site.headline}</p>
          <p>Based in {site.location} · Open to international relocation</p>
          <div className={styles.actions}>
            <Link className="button button-teal" href="/contact">Contact me</Link>
            <a className="button button-outline" href={site.resumePdf} download>Download PDF</a>
          </div>
        </div>
        <CharacterIllustration page="about" />
      </header>

      <section className={styles.section} aria-labelledby="resume-summary">
        <h2 id="resume-summary">Professional summary</h2>
        <p>
          Senior frontend engineer building web and mobile applications for fintech and insurance.
          My recent work spans customer payment flows and multi-tenant payment operations,
          with a focus on frontend architecture, reusable components, and secure workflows.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="resume-experience">
        <h2 id="resume-experience">Professional experience</h2>
        {career.map((position) => (
          <article className={styles.position} key={position.company}>
            <div className={styles.positionHeading}>
              <h3>{position.company}</h3>
              <p>{position.dates}</p>
            </div>
            <p className={styles.role}>{position.title}</p>
            <p>{position.description}</p>
            <ul className={styles.projects}>
              {projects.filter((project) => position.projectSlugs.includes(project.slug)).map((project) => (
                <li key={project.slug}>
                  <strong>
                    {project.caseStudy ? <Link href={`/work/${project.slug}`}>{project.name}</Link> : project.name}
                  </strong>
                  {" — "}{project.summary}
                  {project.caseStudy && ` ${project.highlights[0]}.`}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={styles.section} aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical skills</h2>
        <dl className={styles.skills}>
          {skillGroups.map(({ title, skills }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{skills}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <p><strong>{education.degree}</strong></p>
        <p>{education.institution} · {education.dates}</p>
      </section>
    </article>
  );
}
