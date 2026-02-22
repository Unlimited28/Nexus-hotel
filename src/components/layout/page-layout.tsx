import { Header } from "./header";
import { Footer } from "./footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
