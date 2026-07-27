import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lead Intelligence AI — Premium Enterprise SaaS Platform",
  description: "Automate lead data enrichment and document generation using private local Ollama LLMs and integrated Knowledge Base query pipelines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth font-sans"
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF8] text-[#111111] selection:bg-[#FF8B3D]/30 selection:text-[#FF6200]">
        {children}
      </body>
    </html>
  );
}


