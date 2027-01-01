import type { Metadata, Viewport } from "next";
import { Golos_Text } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteUrl } from "@/data/site";
import "./globals.css";

// Has Ө and Ү. Many Google fonts list cyrillic-ext without them.
const text = Golos_Text({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-text",
});

export const metadata: Metadata = {
  title: { default: "AI хичээл", template: "%s | AI хичээл" },
  description:
    "AI-г монгол хэлээр, эхнээс нь сурах богино хичээлүүд. Эхний гурван хичээл үнэгүй.",
  // Children set their own title and description; the picture is shared.
  openGraph: {
    siteName: "AI хичээл",
    locale: "mn_MN",
    type: "website",
    images: [{ url: `${siteUrl}/share.jpg`, width: 1200, height: 630, alt: "AI-г монголоор, эхнээс нь" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" data-scroll-behavior="smooth" className={text.variable}>
      <body className="font-sans">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-ink px-5 py-3 font-medium text-white focus:translate-y-0"
        >
          Үндсэн хэсэг рүү очих
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
