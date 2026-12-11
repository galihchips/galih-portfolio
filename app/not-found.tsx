import Link from "next/link";
import { CharacterIllustration } from "@/components/character-illustration";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container illustrated-page-hero">
        <div>
          <p className="eyebrow">404 · Page not found</p>
          <h1>This page took a <em>detour.</em></h1>
          <p>The page may have moved. Head back to the portfolio and choose a project from the work section.</p>
          <div className="hero-actions">
            <Link className="button button-teal" href="/work">Browse selected work <ArrowIcon className="icon-sm" /></Link>
          </div>
        </div>
        <CharacterIllustration page="about" />
      </div>
    </section>
  );
}
