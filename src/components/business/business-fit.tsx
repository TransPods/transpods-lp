import { business } from "@/content/business";

export function BusinessFit() {
  const { fit } = business;

  return (
    <section className="w-full bg-[#F7F7FD] py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-5xl flex flex-col gap-8">
        <h2 className="font-bold text-[#292A41] tracking-tight text-[22px] sm:text-3xl text-center">
          {fit.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fit.items.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white p-6 border border-slate-100 shadow-[0_8px_28px_rgba(0,0,0,0.05)] flex flex-col gap-3"
            >
              <h3 className="text-[16px] sm:text-[17px] font-bold text-[#292A41] leading-snug">
                {item.title}
              </h3>
              <p className="text-[13px] font-bold text-[#807EF1]">{item.examples}</p>
              <p className="text-[13px] sm:text-[14px] text-[#666779] leading-relaxed">
                {item.program}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
