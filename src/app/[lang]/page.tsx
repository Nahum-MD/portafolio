import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import styles from "./page.module.css";

type Copy = {
  meta: string;
  title: string;
  body: string;
  switchLabel: string;
  switchHref: `/${Locale}`;
  switchLang: Locale;
};

const copy = {
  es: {
    meta: "Ciudad de México · UTC−6 · Página de prueba",
    title: "Interfaces que funcionan en cualquier pantalla. Hasta en Outlook.",
    body: "Si ves esta frase en Schibsted Grotesk y la línea de arriba en IBM Plex Mono, los tokens y las fuentes funcionan.",
    switchLabel: "English",
    switchHref: "/en",
    switchLang: "en",
  },
  en: {
    meta: "Mexico City · UTC−6 · Test page",
    title: "Interfaces that work on any screen. Even in Outlook.",
    body: "If this sentence is in Schibsted Grotesk and the line above is in IBM Plex Mono, tokens and fonts are working.",
    switchLabel: "Español",
    switchHref: "/es",
    switchLang: "es",
  },
} satisfies Record<Locale, Copy>;

type Props = {
  params: Promise<{ lang: string }>;
};

export default async function HomePage({ params }: Props) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const t = copy[lang];

  return (
    <main className={styles.main}>
      <p className={styles.meta}>{t.meta}</p>
      <h1 className={styles.title}>{t.title}</h1>
      <p className={styles.body}>{t.body}</p>
      <Link href={t.switchHref} hrefLang={t.switchLang} lang={t.switchLang}>
        {t.switchLabel}
      </Link>
    </main>
  );
}