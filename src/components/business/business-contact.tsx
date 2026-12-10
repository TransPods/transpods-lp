import { business } from "@/content/business";
import { ContactButton } from "./contact-button";

export function BusinessContact() {
  const { contact } = business;

  return (
    <section className="w-full py-20 sm:py-28 px-6 bg-gradient-to-b from-[#EEEBFC] via-[#F1F1FD] to-[#E3F4FC]">
      <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-6">
        <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#292A41] tracking-tight leading-snug">
          {contact.title}
        </h2>
        <p className="text-sm sm:text-base text-[#666779] leading-relaxed">{contact.body}</p>
        <div className="pt-2">
          <ContactButton label={contact.cta} />
        </div>
      </div>
    </section>
  );
}
