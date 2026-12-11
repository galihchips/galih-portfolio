import type { CaseEvidence, EvidenceDevice } from "@/lib/case-evidence";
import { EvidenceCarousel } from "./evidence-carousel";
import styles from "./evidence-carousel.module.css";

const devices = ["desktop", "mobile"] as const;
const deviceLabels: Record<EvidenceDevice, string> = { desktop: "Desktop", mobile: "Mobile" };

export function CaseEvidenceGallery({ evidence }: { evidence?: CaseEvidence }) {
  return (
    <section className={`container case-column ${styles.gallery}`} aria-labelledby="case-evidence-title">
      <h2 id="case-evidence-title">Project screenshots</h2>
      {devices.map((device) => {
        const screenshots = evidence?.[device];
        const label = deviceLabels[device];

        return (
          <div className={styles[device]} key={device}>
            {screenshots?.length ? (
              <EvidenceCarousel label={`${label} project screenshots`} screenshots={screenshots} />
            ) : (
              <p className={styles.empty}>{label} screenshots are not available for this case study.</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
