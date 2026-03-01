import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image - Full Coverage */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Professional Healthcare"
          fill
          className="object-cover brightness-[0.65]"
          priority
        />
      </div>

      {/* Content Overlay */}
      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tight animate-slide-up opacity-0 [animation-fill-mode:forwards]">
            Professional Care <br />
            <span className="text-primary-foreground italic">You Can Trust.</span>
          </h1>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full animate-fade-in opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards]"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
