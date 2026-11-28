import type { Metadata } from "next";
import {
  JetBrains_Mono,
  League_Spartan,
  Space_Grotesk,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const uiSans = Space_Grotesk({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
});

const uiMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const uiDisplay = League_Spartan({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-chi-self-31.vercel.app"),
  title: "Rajat Sharma | Python & AI Systems Engineer · Co-Founder @ Pradite",
  description:
    "Interactive VS Code developer operating system of Rajat Sharma — Python & AI Systems Engineer, Co-Founder @ Pradite, creator of Hybrid GraphRAG, NotebookLM-lite, Ghost AI & DSA Tracker Pro.",
  keywords: [
    "Rajat Sharma",
    "Pradite",
    "Python Developer",
    "AI Engineer",
    "AI Systems Engineer",
    "Full Stack Developer",
    "Hybrid GraphRAG",
    "NotebookLM-lite",
    "Ghost AI",
    "DSA Tracker Pro",
    "FastAPI",
    "Neo4j",
    "Kanpur Institute of Technology",
    "Next.js 16",
    "React 19",
    "VS Code Portfolio",
  ],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Rajat Sharma | Python & AI Systems Engineer · Co-Founder @ Pradite",
    description:
      "Interactive VS Code portfolio: explore Hybrid GraphRAG, NotebookLM-lite, Pradite, Ghost AI, 160+ LeetCode & DSA pulse, and terminal CLI.",
    type: "website",
    siteName: "Rajat Sharma Portfolio",
    url: "https://portfolio-chi-self-31.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajat Sharma | Python & AI Systems Engineer · Co-Founder @ Pradite",
    description:
      "Interactive VS Code developer OS of Rajat Sharma — Python & AI Systems Engineer, Co-Founder @ Pradite, creator of Hybrid GraphRAG & NotebookLM-lite.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rajat Sharma",
    url: "https://portfolio-chi-self-31.vercel.app",
    image: "https://portfolio-chi-self-31.vercel.app/opengraph-image",
    jobTitle: "Python & AI Systems Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Pradite",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Kanpur Institute of Technology",
    },
    sameAs: [
      "https://github.com/RajatSharma404",
      "https://www.linkedin.com/in/rajat-sharma-9a053128b/",
      "https://leetcode.com/u/RajatSharma404/",
    ],
    knowsAbout: [
      "Python",
      "FastAPI",
      "GraphRAG",
      "RAG & Information Retrieval",
      "Full Stack Development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "DSA",
    ],
  };

  return (
    <html
      lang="en"
      className={`${uiSans.variable} ${uiMono.variable} ${uiDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-9999 focus:rounded focus:bg-black focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
