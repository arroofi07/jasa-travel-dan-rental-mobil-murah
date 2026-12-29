export function FaqList({
  title,
  items,
  intro = "Jawaban singkat soal tarif, jadwal, dan cara pesan. Konfirmasi terbaru ke admin sebelum berangkat.",
}: {
  title: string;
  items: { q: string; a: string }[];
  intro?: string;
}) {
  return (
    <section className="grid gap-8 py-12 md:grid-cols-[0.8fr_1.2fr]" id="faq">
      <div>
        <h2 className="text-3xl">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{intro}</p>
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-border py-4 open:border-primary/40">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span className="mt-0.5 text-muted-foreground group-open:hidden" aria-hidden="true">+</span>
              <span className="mt-0.5 hidden text-muted-foreground group-open:inline" aria-hidden="true">−</span>
            </summary>
            <p className="pt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
