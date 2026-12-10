import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/business";
import { landing } from "@/content/landing";

/** 法人向けページ用のヘッダー。トップの #アンカーではなく、相談フォームへの CTA だけを置く */
export function BusinessHeader() {
  const { nav } = business;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
      <div className="mx-auto flex h-20 sm:h-24 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center gap-2 group" aria-label={nav.logoAlt}>
          <Image
            src="/kotoriva-logo.png"
            alt={nav.logoAlt}
            width={240}
            height={78}
            className="h-12 sm:h-15 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
        </Link>

        <a
          href={landing.footer.contact.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center h-9 sm:h-10 px-5 sm:px-6 rounded-full bg-gradient-to-r from-[#807EF1] to-[#88D8EE] text-white font-bold text-xs sm:text-[13px] tracking-wide shadow-md shadow-[#807EF1]/25 hover:opacity-95 active:scale-95 transition-all duration-200"
        >
          {nav.cta}
        </a>
      </div>
    </header>
  );
}
