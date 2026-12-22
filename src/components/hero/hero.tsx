import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import styles from "./hero.module.css";

type Props = {
  content: Dictionary["hero"];
};

export function Hero({ content }: Props) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <p className={styles.meta}>{content.meta}</p>

      <h1 id="hero-title" className={styles.title}>
        {content.title}
      </h1>

      <div className={styles.body}>
        <div className={styles.intro}>
          <p className={styles.lead}>{content.lead}</p>

          <div className={styles.actions}>
            <a href="#proyectos" className={styles.primary}>
              {content.projectsAction}
            </a>
            <a href={site.cv} hrefLang="es" className={styles.secondary}>
              {content.cvAction}
            </a>
            <a href={site.linkedin} className={styles.textLink}>
              LinkedIn
            </a>
            <a href={site.github} className={styles.textLink}>
              GitHub
            </a>
          </div>
        </div>

        <dl className={styles.facts}>
          {content.facts.map((fact) => (
            <div key={fact.term} className={styles.fact}>
              <dt className={styles.term}>{fact.term}</dt>
              <dd className={styles.detail}>{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}