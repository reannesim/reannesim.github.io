import type { Metadata } from "next"
import { assetPath, siteUrl } from "@/lib/site"
import "@fontsource/poppins/400.css"
import "@fontsource/poppins/600.css"
import "../styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  alternates: { canonical: `${siteUrl}/` },
  title: "Reanne's Portfolio",
  description: "NUS Statistics and Quantitative Finance student exploring data analytics, financial analysis, and leadership.",
  authors: [{ name: "Reanne Sim En Ru" }],
  icons: { icon: { url: assetPath("/images/reanne-profile.png"), type: "image/png" } },
  openGraph: { title: "Reanne Sim En Ru | Portfolio", description: "Statistics, quantitative finance, and data analytics. Explore my experience and leadership.", type: "website", locale: "en_SG" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

