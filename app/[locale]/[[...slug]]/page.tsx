import Site from "@/components/Site";
import { pageNames, type Locale, type PageName } from "@/lib/content";

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

export default async function LocalizedPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "ar" ? "ar" : "en";
  const candidate = slug?.[0] ?? "home";
  const page: PageName = pageNames.includes(candidate as PageName) ? candidate as PageName : "home";
  return <Site locale={locale} page={page} />;
}
