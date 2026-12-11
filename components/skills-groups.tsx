import { skillGroups } from "@/lib/portfolio-data";

export function SkillsGroups() {
  return <div className="skill-grid">{skillGroups.map((group) => <article className="skill-group" key={group.title}><h3>{group.title}</h3><p>{group.skills}</p></article>)}</div>;
}
