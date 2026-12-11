import { career } from "@/lib/portfolio-data";

export function CareerTimeline() {
  return (
    <ol className="timeline">
      {career.map((item) => (
        <li className="timeline-item" key={item.dates}>
          <p className="timeline-date">{item.dates}</p>
          <div>
            <h3>{item.company}</h3>
            <p className="timeline-title">{item.title}</p>
            <p className="timeline-description">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
