import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="section-container text-center">
        <SectionHeader
          centered
          subtitle="404 Error"
          title="The Destination is Missing"
          description="The page you are looking for has been moved or does not exist. Let us guide you back to our main lobby."
        />
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
          <Link href="/" className="btn-gold">
            Return to Home
          </Link>
          <Link href="/rooms" className="btn-outline">
            View Our Rooms
          </Link>
        </div>
      </div>
    </div>
  );
}
