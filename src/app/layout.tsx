import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trinh Van Ban — Backend & Full-Stack Developer",
  description:
    "Personal portfolio of Trinh Van Ban — Backend & Full-Stack Developer specializing in Java 17, Spring Boot, PostgreSQL, Next.js, and TypeScript. Based in Da Nang, Vietnam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-primary antialiased">{children}</body>
    </html>
  );
}
