import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center bg-white">
      {/* Background Image - Full Coverage */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Dr. Subodh Kulkarni Professional Care"
          fill
          className="object-cover brightness-[0.65] scale-100 animate-fade-in"
          priority
        />
      </div>

      {/* Content Overlay - Clean Minimal Text */}
      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <div className="max-w-4xl mx-auto space-y-8 flex flex-col items-center">
          <div className="space-y-4">
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.1] mb-6 drop-shadow-md">
              <span className="block animate-slide-up opacity-0 [animation-fill-mode:forwards]"> Professional Care</span>
              <span className="block italic text-primary animate-slide-up opacity-0 [animation-delay:300ms] [animation-fill-mode:forwards]">You Can Trust.</span>
            </h1>
            <div className="w-16 h-1.5 bg-primary mx-auto rounded-full animate-reveal opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]"></div>
          </div>
          
          <div className="animate-reveal opacity-0 [animation-delay:1000ms] [animation-fill-mode:forwards]">
            <Button asChild size="lg" className="h-16 px-10 rounded-full text-lg font-black shadow-2xl hover:scale-105 transition-transform bg-primary text-white border-none">
              <Link href="#appointment">
                Book an Appointment
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden sm:block">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center p-1.5">
          <div className="w-1 h-2.5 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
