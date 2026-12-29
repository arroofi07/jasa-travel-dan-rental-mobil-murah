import { admins } from "@/data/company";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function WhatsappStrip() {
  return (
    <section className="border-b border-border/80 bg-background" aria-label="Nomor WhatsApp">
      <div className="wrap flex items-center gap-3 py-2 text-xs">
        <p className="shrink-0 font-medium tracking-[0.16em] text-muted-foreground uppercase">WhatsApp</p>
        <ul className="flex min-w-0 flex-1 flex-nowrap gap-x-4 overflow-x-auto pb-0.5 md:flex-wrap md:overflow-visible">
          {admins.map((admin) => (
            <li key={`${admin.short}-${admin.phone}`} className="shrink-0">
              <a
                href={waLink(admin.wa, defaultWaText())}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-muted-foreground hover:text-foreground"
              >
                {admin.short} {admin.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
