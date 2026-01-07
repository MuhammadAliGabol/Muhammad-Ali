import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Senior Full-Stack Developer | Web & Mobile Solutions",
  description:
    "Senior JavaScript engineer specializing in custom web applications, mobile apps, and API development. Scalable, maintainable code delivered on time.",
  keywords: [
    "full-stack developer",
    "javascript engineer",
    "web development",
    "mobile app development",
    "react developer",
    "node.js developer",
  ],
  authors: [{ name: "Muhammad Ali" }],
  openGraph: {
    title: "Senior Full-Stack Developer | Web & Mobile Solutions",
    description:
      "Custom web and mobile applications built with modern JavaScript stack. Reliable, scalable, and maintainable.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Senior Full-Stack Developer | Web & Mobile Solutions",
    description:
      "Custom web and mobile applications built with modern JavaScript stack.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
