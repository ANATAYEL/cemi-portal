import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AppLocale, locales } from "@/i18n/routing";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: AppLocale };
}) {
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={messages}>
      <Nav locale={params.locale} />
      <main className="container py-10">{children}</main>
      <Footer locale={params.locale} />
    </NextIntlClientProvider>
  );
}
