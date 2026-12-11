import Image from "next/image";
import styles from "./character-illustration.module.css";

type CharacterScene = "home" | "work" | "about" | "contact";

export function CharacterIllustration({ page }: { page: CharacterScene }) {
  const isHero = page === "home";

  return (
    <div className={`character-illustration character-${isHero ? "hero" : "compact"}`}>
      <div className={styles.scene} data-page={page} aria-hidden="true">
        <Image
          src={`/character/${page}.webp`}
          alt=""
          width={1536}
          height={1024}
          fetchPriority={isHero ? "high" : undefined}
          loading={isHero ? "eager" : "lazy"}
        />
      </div>
    </div>
  );
}
