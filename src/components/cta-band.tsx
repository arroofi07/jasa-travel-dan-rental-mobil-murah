import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function CtaBand({
  title = "Siap berangkat?",
  text = "Chat admin untuk kursi, jadwal, dan tarif terbaru.",
  topic,
}: {
  title?: string;
  text?: string;
  topic?: string;
}) {
  return (
    <section className="wrap mb-8 rounded-xl bg-ink px-6 py-10 text-[#f4efe6] md:px-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm text-[#d8d0c4]">{text}</p>
        </div>
        <Button asChild className="h-11 bg-white px-5 text-[#14110e] hover:bg-white/90">
          <a href={waLink(company.whatsappPrimary, defaultWaText(topic))} target="_blank" rel="noopener noreferrer">
            WhatsApp {company.phoneDisplay}
          </a>
        </Button>
      </div>
    </section>
  );
}
