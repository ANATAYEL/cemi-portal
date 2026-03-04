import {getRequestConfig} from "next-intl/server";
import {locales, defaultLocale} from "./routing";

export default getRequestConfig(async ({locale}) => {
  const resolved = locales.includes(locale as any) ? locale : defaultLocale;
  return {
    locale: resolved,
    messages: (await import(`../messages/${resolved}.json`)).default
  };
});
