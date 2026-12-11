import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eugene Maposa | Computer Science Graduate & Software Developer",
  description: "Computer Science graduate from the National University of Science and Technology (Upper Second Class, 2.1) and Software Developer & Lab Technician at the NUST IBD Software Development Centre. Winner of two 1st-place 2026 innovation awards for ZIMSCORE.",
  keywords: [
    "Eugene Maposa",
    "Computer Science Graduate",
    "NUST Bulawayo",
    "IBD Software Development Centre",
    "Technovation Centre",
    "Zimscore",
    "Software Developer Zimbabwe",
    "Full-Stack Web Development",
    "Node.js & Express"
  ],
  authors: [{ name: "Eugene Maposa" }],
  openGraph: {
    title: "Eugene Maposa | Computer Science Graduate & Software Developer",
    description: "Portfolio of Eugene Maposa — B.Sc. Honours Computer Science (2.1, 496 credits) from NUST, 2x 2026 1st-place award winner (ZIMSCORE), IBD Software Development Centre experience, and full-stack software projects.",
    url: "https://my-portfolio-nine-kappa-40.vercel.app",
    siteName: "Eugene Maposa Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eugene Maposa | Computer Science Graduate & Software Developer",
    description: "B.Sc. Honours in Computer Science (2.1) from NUST. Software Developer & Lab Technician at NUST IBD Software Development Centre & 2x 2026 1st-place innovation award winner.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-emerald-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
