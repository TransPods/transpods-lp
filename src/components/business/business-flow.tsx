import { business } from "@/content/business";

/** トップの5ステップと同じ系統の色を6ステップ分に広げたもの */
const STEP_COLORS: Record<number, string> = {
  1: "#87CCEF",
  2: "#85BFEE",
  3: "#84A9F0",
  4: "#8297F0",
  5: "#818AF0",
  6: "#8082F0",
};

export function BusinessFlow() {
  const { flow } = business;

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-3xl flex flex-col gap-6">
        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight bg-gradient-to-r from-[#807EF1] to-[#88D8EE] bg-clip-text text-transparent w-fit">
          {flow.title}
        </h2>

        <ol className="rounded-[28px] bg-white p-5 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-slate-100 space-y-5 sm:space-y-6">
          {flow.steps.map((step) => (
            <li key={step.number} className="flex items-start gap-3.5 sm:gap-4">
              <div
                style={{ backgroundColor: STEP_COLORS[step.number] ?? "#87CCEF" }}
                className="shrink-0 w-8 h-8 rounded-lg text-white flex items-center justify-center font-black text-sm shadow-sm mt-0.5"
              >
                {step.number}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] sm:text-[16px] font-bold text-[#292A41] mb-0.5">
                  {step.title}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-[#9091A2] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
