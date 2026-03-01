
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-end justify-center bg-white overflow-hidden">
      {/* Background Image - Full Screen */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Dr. Subodh Kulkarni Clinic"
          fill
          className="object-cover brightness-[0.9] contrast-[1.02]"
          priority
        />
        {/* Elegant overlay for text contrast at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content Overlay - Centered and positioned lower */}
      <div className="container relative z-10 mx-auto px-6 pb-20 md:pb-32 text-center">
        <div className="max-w-4xl mx-auto space-y-10 animate-fade-up">
          <div className="space-y-4">
            <h1 className="text-white text-4xl md:text-7xl font-bold tracking-tighter leading-[1.1] drop-shadow-sm">
              Professional Care<br />
              <span className="text-primary">You Can Trust.</span>
            </h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="h-14 px-12 rounded-full text-base font-bold shadow-2xl transition-all bg-primary hover:bg-primary/90 hover:scale-105 active:scale-95">
              <Link href="#appointment">
                Book Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
