import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import { translatedRoutes } from "@/i18n/translated-routes";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Sans_Devanagari, Noto_Sans_JP, Noto_Sans_Arabic } from "next/font/google";
import { locales, isPublishedLocale, isRtl, type Locale } from "@/i18n/locales";
import { routing } from "@/i18n/routing";
import { noindexFollowRobots } from "@/lib/seo";
import { OrganizationJsonLd, SoftwareApplicationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { ConsentBanner } from "@/components/ui/ConsentBanner";

/** Root locale layout must read params for <html lang>, dir, fonts, and i18n messages. */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // Draft locales default to noindex. Allowlisted translated routes override
  // robots in their own generateMetadata. Middleware still sets X-Robots-Tag.
  if (isPublishedLocale(locale)) return {};
  return { robots: noindexFollowRobots };
}

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoJP = Noto_Sans_JP({
  variable: "--font-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const tChrome = await getTranslations({ locale, namespace: "chrome" });
  const published = isPublishedLocale(locale);

  // Read from config, not from request headers: headers() would make every page
  // dynamic and skip Cloudflare cache interception. Per-route noindex still
  // comes from generateMetadata and middleware X-Robots-Tag. html lang uses the
  // locale when that locale has at least one allowlisted translated page so
  // /hi/kundli-milan and /id/weton-jodoh render lang=hi/id without headers().
  const localeHasTranslatedRoute = Boolean(translatedRoutes[locale as Locale]?.size);
  const htmlLang = published || localeHasTranslatedRoute ? locale : "en";
  const rtl = (published || localeHasTranslatedRoute) && isRtl(locale as Locale);

  const fontVars = [
    cormorantGaramond.variable,
    dmSans.variable,
    (published || localeHasTranslatedRoute) && locale === "hi" ? notoDevanagari.variable : "",
    (published || localeHasTranslatedRoute) && locale === "ja" ? notoJP.variable : "",
    (published || localeHasTranslatedRoute) && locale === "ar" ? notoArabic.variable : "",
  ].filter(Boolean).join(" ");

  const useLocaleFont = published || localeHasTranslatedRoute;
  const bodyFontFamily =
    useLocaleFont && locale === "hi"
      ? "var(--font-devanagari), var(--font-dm-sans), var(--font-body)"
      : useLocaleFont && locale === "ja"
        ? "var(--font-jp), var(--font-dm-sans), var(--font-body)"
        : useLocaleFont && locale === "ar"
          ? "var(--font-arabic), var(--font-dm-sans), var(--font-body)"
          : "var(--font-dm-sans), var(--font-body)";

  return (
    <html
      lang={htmlLang}
      dir={rtl ? "rtl" : "ltr"}
      className={`${fontVars} h-full`}
      suppressHydrationWarning
    >
      <head>
        <OrganizationJsonLd />
        <SoftwareApplicationJsonLd />
        <WebSiteJsonLd />
        <meta name="google-adsense-account" content="ca-pub-4058029196087745" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4058029196087745"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WPZL23HX');`}
        </Script>
      </head>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ fontFamily: bodyFontFamily }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[300] focus:px-4 focus:py-2 focus:bg-[var(--crimson-love)] focus:text-white focus:rounded focus:text-sm"
        >
          {tChrome("skipToContent")}
        </a>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WPZL23HX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <NextIntlClientProvider messages={messages}>
          {children}
          <ConsentBanner />
        </NextIntlClientProvider>
        <noscript>
          <p className="mx-auto max-w-2xl px-4 pb-8 text-sm text-center" style={{ color: "#a0a0a0" }}>
            {tChrome("needsJavascript")}
          </p>
        </noscript>
      </body>
    </html>
  );
}
