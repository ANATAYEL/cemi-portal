"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales, localeLabels, AppLocale } from "@/i18n/routing";
import clsx from "clsx";

function replaceLocale(pathname: string, locale: AppLocale) {
  // pathname always starts with /{locale}/...
  const parts = pathname.split("/");
  if (parts.length < 2) return `/${locale}`;
  parts[1] = locale;
  return parts.join("/") || `/${locale}`;
}

export default function FlagSwitcher({ current }: { current: AppLocale }) {
  const pathname = usePathname() || `/${current}`;
  return (
    <div className="flex items-center gap-2">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={replaceLocale(pathname, loc)}
          className={clsx(
            "text-lg leading-none rounded-md px-1.5 py-1 hover:bg-slate-100",
            loc === current && "bg-slate-100"
          )}
          aria-label={localeLabels[loc].label}
          title={localeLabels[loc].label}
        >
          {localeLabels[loc].flag}
        </Link>
      ))}
    </div>
  );
}
