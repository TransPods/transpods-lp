import { business } from "@/content/business";

/** 始め方と運営情報 */
export function BusinessStart() {
  const { start, operator } = business;

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-3xl flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-[#292A41] tracking-tight text-[22px] sm:text-3xl">
            {start.title}
          </h2>
          <p className="text-[14px] sm:text-base lg:text-[17px] text-[#666779] leading-loose">
            {start.body}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-zinc-100 pt-8">
          <h2 className="text-sm font-bold text-[#9091A2] tracking-wider">{operator.title}</h2>
          {operator.lines.map((line) => (
            <p key={line} className="text-[14px] sm:text-[15px] text-[#666779] leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
