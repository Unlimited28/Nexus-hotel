import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className, light = false }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)}>
      <div className="relative w-10 h-10 flex items-center justify-center border-2 border-gold rotate-45 group-hover:bg-gold transition-colors duration-500">
        <span className={cn(
          "font-serif text-lg font-bold -rotate-45 transition-colors duration-500 tracking-tighter",
          light ? "text-gold group-hover:text-background" : "text-gold group-hover:text-background"
        )}>
          NG
        </span>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-background border border-gold" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-serif text-xl tracking-wider font-bold text-foreground">
          NEXUS <span className="text-gold">GRAND</span>
        </span>
        <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-gold">
          Hotel & Suites
        </span>
      </div>
    </Link>
  );
}
