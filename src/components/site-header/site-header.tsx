import Link from "next/link";
import { Suspense } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import { LanguageSwitch } from "./language-switch";
import styles from "./site-header.module.css";

type Props = {
  lang: Locale;
};

export function SiteHeader({ lang }: Props) {
  const t = getDictionary(lang);
  const otherLocale: Locale = lang === "es" ? "en" : "es";
  const otherLanguageName = getDictionary(otherLocale).languageName;

  const links = [
    { href: `/${lang}#proyectos`, label: t.nav.projects },
    { href: `/${lang}#experiencia`, label: t.nav.experience },
    { href: `/${lang}#stack`, label: t.nav.stack },
    { href: `/${lang}#contacto`, label: t.nav.contact },
  ];

  return (
    <>
      <a href="#contenido" className={styles.skipLink}>
        {t.skipLink}
      </a>

      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href={`/${lang}`} className={styles.home}>
            {site.name}
          </Link>

          <nav aria-label={t.nav.label} className={styles.nav}>
            <ul className={styles.list}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.languageSlot}>
            <Suspense
              fallback={
                <Link
                  href={`/${otherLocale}`}
                  hrefLang={otherLocale}
                  lang={otherLocale}
                  className={styles.language}
                >
                  {otherLanguageName}
                </Link>
              }
            >
              <LanguageSwitch targetLocale={otherLocale} label={otherLanguageName} />
            </Suspense>
          </div>
        </div>
      </header>
    </>
  );
}