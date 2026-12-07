import { sitePath } from "@/lib/paths";
import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
import "./scroll-story.css";
export const metadata: Metadata = {
  title: "Пауза | Кофе и немного времени",
  description:
    "Кофе, выпечка и маленькие радости. Демонстрационный сайт кофейни: изучайте меню и сохраняйте любимое.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" data-type="place">
      <head>
        <meta name="page-type" content="place" />
        <meta name="site-kind" content="other" />
        <meta name="page-kind" content="place" />
        <link rel="stylesheet" href={sitePath("/fonts/literata/display.css")} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
