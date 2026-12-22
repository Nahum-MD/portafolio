"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import styles from "./site-header.module.css";

type Props = {
  targetLocale: Locale;
  label: string;
};

export function LanguageSwitch({ targetLocale, label }: Props) {
  const pathname = usePathname();

  // "/es/proyectos/lumen" → ["", "es", "proyectos", "lumen"] → cambia el idioma
  const segments = pathname.split("/");
  segments[1] = targetLocale;
  const href = segments.join("/");

  return (
    <Link href={href} hrefLang={targetLocale} lang={targetLocale} className={styles.language}>
      {label}
    </Link>
  );
}