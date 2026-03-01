import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center bg-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Professional Healthcare"
          fill
          className="object-cover brightness-[0.75] contrast-[1.05]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Content Overlay */}
      <div className="container relative z-10 mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tighter leading-[1.05] animate-fade-up">
              Professional Care<br />
              <span className="text-primary">You Can Trust.</span>
            </h1>
          </div>
          
          <div className="animate-fade-up delay-200">
            <Button asChild size="lg" className="h-14 px-10 rounded-full text-base font-semibold shadow-2xl hover:scale-105 transition-all bg-primary hover:bg-primary/90">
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