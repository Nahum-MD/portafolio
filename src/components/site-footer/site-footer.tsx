import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import styles from "./site-footer.module.css";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

type Props = {
  lang: Locale;
};

export function SiteFooter({ lang }: Props) {
  const t = getDictionary(lang).footer;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          © <CurrentYear /> {site.name}
        </p>
        <p>
          {t.madeWith} · <a href={site.repository}>{t.source}</a>
        </p>
      </div>
    </footer>
  );
}