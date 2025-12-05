import { notFound } from "next/navigation";
import { locales, defaultLocale, getTranslations } from "@/lib/i18n";
import { LocaleProvider } from "@/contexts/LocaleContext";
import Header from "@/components/Header";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const translations = await getTranslations(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider locale={locale} translations={translations}>
          <div className="relative min-h-screen">
            <div className="fixed inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />

              <div className="absolute top-0 left-0 h-[50vh] w-[50vw] bg-primary/3 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 h-[50vh] w-[50vw] bg-primary/2 rounded-full blur-3xl" />

              <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--muted-foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted-foreground)/0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
            </div>

            <Header />
            <main className="relative">{children}</main>

            <footer className="relative mt-20 border-t bg-background/50 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                  <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Blog CMS. All rights reserved.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Built with Next.js & Strapi
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
