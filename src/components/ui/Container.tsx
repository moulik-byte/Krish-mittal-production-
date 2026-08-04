import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1400px] px-6 md:px-10", className)}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  tagline,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  tagline?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
      )}
      <h2 className="font-display text-4xl md:text-6xl text-ink">{title}</h2>
      {tagline && (
        <p className="font-script mt-2 text-xl text-gold md:text-2xl">{tagline}</p>
      )}
      <div
        className={cn(
          "hairline mt-6 max-w-[120px]",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
