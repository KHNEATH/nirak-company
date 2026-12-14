import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nirak Engineering — Highway & Infrastructure Advisory",
    template: "%s | Nirak Engineering",
  },
  description:
    "Independent geometric design, grade separation, structural pavement engineering, and road safety audits for national highway authorities and infrastructure consortia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <body className="bg-white text-dohwa-ink font-body antialiased selection:bg-dohwa-green selection:text-white">
        {children}
      </body>
    </html>
  );
}
