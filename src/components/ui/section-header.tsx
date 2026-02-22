import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  description,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl mb-16", centered && "mx-auto text-center", className)}>
      {subtitle && (
        <span className="text-gold text-sm font-semibold tracking-[0.3em] uppercase block mb-4 animate-fade-in">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-foreground leading-tight animate-slide-up">
        {title}
      </h2>
      {description && (
        <p className="text-foreground/60 text-lg leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {description}
        </p>
      )}
    </div>
  );
}
