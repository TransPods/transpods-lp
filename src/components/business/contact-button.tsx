import { ArrowUpRight } from "lucide-react";
import { landing } from "@/content/landing";

/** 相談フォーム（お問い合わせ Google フォーム）への CTA ボタン */
export function ContactButton({ label }: { label: string }) {
  return (
    <a
      href={landing.footer.contact.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 px-7 sm:px-9 py-3.5 rounded-full bg-gradient-to-r from-[#807EF1] to-[#88D8EE] text-white font-bold text-sm sm:text-base tracking-wide shadow-xl shadow-[#807EF1]/30 hover:shadow-2xl hover:shadow-[#807EF1]/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
    >
      <span>{label}</span>
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  );
}
