import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-end bg-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Professional Healthcare"
          fill
          className="object-cover brightness-[0.85] contrast-[1.05]"
          priority
        />
        {/* Subtle gradient to ensure text readability at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content Overlay - Positioned lower as requested */}
      <div className="container relative z-10 mx-auto px-6 pb-24 md:pb-32">
        <div className="max-w-4xl space-y-8 animate-fade-up">
          <div className="space-y-4">
            <h1 className="text-white text-4xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
              Professional Care<br />
              <span className="text-primary">You Can Trust.</span>
            </h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="h-14 px-10 rounded-full text-base font-semibold shadow-2xl transition-all bg-primary hover:bg-primary/90">
              <Link href="#appointment">
                Book Appointment
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
