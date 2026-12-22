import { notFound } from "next/navigation";
import { Hero } from "@/components/hero/hero";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Props = {
  params: Promise<{ lang: string }>;
};

export default async function HomePage({ params }: Props) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);

  return <Hero content={t.hero} />;
}