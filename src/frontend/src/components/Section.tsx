import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "primary";
}

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  const bgClasses = {
    default: "bg-background",
    muted: "bg-muted/30",
    primary: "bg-primary/5",
  };

  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", bgClasses[variant], className)}
    >
      <div className="container mx-auto px-4 lg:px-8">{children}</div>
    </section>
  );
}
