import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  title,
  subtitle,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "space-y-2",
        align === "center" && "text-center",
        className,
      )}
    >
      <h2 className="text-h2 font-semibold tracking-tight">{title}</h2>
      {subtitle ? (
        <p className="text-body-lg text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}
