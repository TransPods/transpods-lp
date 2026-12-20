import type { Metadata } from "next";
import { BusinessHeader } from "@/components/business/business-header";
import { BusinessHero } from "@/components/business/business-hero";
import { BusinessProblem } from "@/components/business/business-problem";
import { BusinessFlow } from "@/components/business/business-flow";
import { BusinessFit } from "@/components/business/business-fit";
import { BusinessCases } from "@/components/business/business-cases";
import { BusinessStart } from "@/components/business/business-start";
import { BusinessContact } from "@/components/business/business-contact";
import { Footer } from "@/components/sections/footer";
import { business } from "@/content/business";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: business.meta.title,
  description: business.meta.description,
  alternates: { canonical: "/business" },
  // openGraph・twitter はルートの設定を丸ごと置き換えるので、画像やサイト名もここで指定する
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: business.meta.title,
    description: business.meta.description,
    url: "/business",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: business.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: business.meta.title,
    description: business.meta.description,
    images: [siteConfig.ogImage],
  },
};

/** 法人向けページ。文言は src/content/business.ts に集約 */
export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-[#807EF1]/25 selection:text-[#292A41]">
      <BusinessHeader />
      <main className="flex flex-col items-center w-full">
        <BusinessHero />
        <BusinessProblem />
        <BusinessFlow />
        <BusinessFit />
        <BusinessCases />
        <BusinessStart />
        <BusinessContact />
      </main>
      <Footer />
    </div>
  );
}
