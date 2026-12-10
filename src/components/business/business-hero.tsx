import Image from "next/image";
import { business } from "@/content/business";
import { ContactButton } from "./contact-button";

export function BusinessHero() {
  const { hero } = business;

  return (
    <section className="relative w-full overflow-hidden bg-white pt-32 pb-20 lg:pt-44 lg:pb-28 text-[#292A41]">
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        <Image src="/hero-bg.png" alt="" fill priority className="object-cover object-bottom" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-12 flex flex-col items-start gap-6">
        <span className="text-[#807EF1] text-[13px] sm:text-sm lg:text-base font-bold tracking-wide">
          {hero.badge}
        </span>

        <h1 className="font-extrabold leading-[1.3] tracking-tight text-[26px] sm:text-4xl lg:text-[46px]">
          {hero.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="max-w-2xl text-sm sm:text-base lg:text-[17px] text-[#666779] leading-relaxed">
          {hero.subtitle}
        </p>

        <div className="pt-3">
          <ContactButton label={hero.cta} />
        </div>
      </div>
    </section>
  );
}
