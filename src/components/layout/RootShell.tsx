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
              "var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('cota-theme')==='light')d.dataset.theme='light';if(sessionStorage.getItem('ac-boot'))d.dataset.booted='';sessionStorage.setItem('ac-boot','1')}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd(locale)).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
