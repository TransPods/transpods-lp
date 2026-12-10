import { business } from "@/content/business";

export function BusinessProblem() {
  const { problem } = business;

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-3xl flex flex-col gap-6">
        <h2 className="font-bold text-[#292A41] leading-[1.4] tracking-tight text-[22px] sm:text-3xl lg:text-[34px]">
          {problem.title}
        </h2>
        <p className="text-[14px] sm:text-base lg:text-[17px] text-[#666779] leading-loose">
          {problem.body}
        </p>
      </div>
    </section>
  );
}
