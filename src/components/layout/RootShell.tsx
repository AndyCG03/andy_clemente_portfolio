import localFont from "next/font/local";
import type { ReactNode } from "react";
import { personJsonLd } from "@/lib/seo";
import type { Locale } from "@/i18n/types";
import "@/app/globals.css";
const inter = localFont({
  src: "../../assets/fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
});
export function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('cota-theme')==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd(locale)),
          }}
        />
        {children}
      </body>
    </html>
  );
}
