import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { WindowEventProvider } from "@/contexts/window-event-provider";
import { ThemeProvider } from "@/components/theme";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Hanumantha Rao Vaddi",
    template: "%s | Hanumantha Rao Vaddi",
  },
  description:
    "Java developer specializing in Java, Spring Boot, Spring Security, Spring AI, React, and MySQL.",
  keywords: [
    "Hanumantha Rao Vaddi",
    "Java",
    "Spring Boot",
    "Spring Security",
    "Spring AI",
    "React",
    "MySQL",
    "Java Developer",
  ],
  authors: [{ name: "Hanumantha Rao Vaddi" }],
  openGraph: {
    title: "Hanumantha Rao Vaddi",
    description:
      "Java developer specializing in Java, Spring Boot, Spring Security, Spring AI, React, and MySQL.",
    url: "https://github.com/Hanumanthu2005",
    siteName: "Hanumantha Rao Vaddi",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    title: "Hanumantha Rao Vaddi",
    description: "Java developer portfolio of Hanumantha Rao Vaddi",
    creator: "@Hanumanthu2005",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <WindowEventProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </WindowEventProvider>
      </body>
    </html>
  );
}
