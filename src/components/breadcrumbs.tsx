import Link from "next/link";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  tone = "default",
  contained = true,
}: {
  items: { href: string; label: string }[];
  tone?: "default" | "onDark";
  contained?: boolean;
}) {
  const onDark = tone === "onDark";

  return (
    <nav
      className={cn(
        "flex flex-wrap gap-2 text-sm",
        contained && "wrap pt-5",
        onDark ? "text-white/70" : "text-muted-foreground",
      )}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => (
        <span key={item.href} className="inline-flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true">/</span> : null}
          {index === items.length - 1 ? (
            <span className={onDark ? "text-white" : "text-foreground"}>{item.label}</span>
          ) : (
            <Link href={item.href} className={onDark ? "hover:text-white" : "hover:text-primary"}>
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
