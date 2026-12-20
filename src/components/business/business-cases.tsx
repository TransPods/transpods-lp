import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/content/business";

/** 制作事例。掲載の了承を得た番組だけを並べる */
export function BusinessCases() {
  const { cases } = business;

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-3xl flex flex-col gap-8">
        <h2 className="font-bold text-[#292A41] tracking-tight text-[22px] sm:text-3xl text-center">
          {cases.title}
        </h2>

        {cases.items.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-white p-6 border border-slate-100 shadow-[0_8px_28px_rgba(0,0,0,0.05)] flex flex-col sm:flex-row gap-6 items-center sm:items-start"
          >
            <Image
              src={item.coverImage}
              alt={item.program}
              width={160}
              height={160}
              className="w-40 h-40 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex flex-col gap-3">
              <h3 className="text-[17px] sm:text-lg font-bold text-[#292A41] leading-snug">
                {item.program}
              </h3>
              <p className="text-[13px] font-bold text-[#807EF1]">{item.maker}</p>
              <p className="text-[13px] sm:text-[14px] text-[#666779] leading-relaxed">
                {item.description}
              </p>
              <a
                href={item.listen.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-bold text-[#807EF1] hover:underline"
              >
                {item.listen.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
