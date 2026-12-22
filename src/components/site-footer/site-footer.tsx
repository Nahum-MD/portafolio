import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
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
          © <CurrentYear /> Nahum Mendoza
        </p>
        <p>
          {t.madeWith} · <a href="https://github.com/Nahum-MD/portafolio">{t.source}</a>
        </p>
      </div>
    </footer>
  );
}