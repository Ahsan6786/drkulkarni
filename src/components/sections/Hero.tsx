import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center bg-white">
      {/* Background Image - Full Coverage */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Professional Healthcare"
          fill
          className="object-cover brightness-[0.6] scale-105 animate-fade-in"
          priority
        />
      </div>

      {/* Content Overlay - Clean Minimal Text */}
      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-6">
          <h1 className="text-white text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] mb-8">
            <span className="block animate-slide-up opacity-0 [animation-fill-mode:forwards]">Professional Care</span>
            <span className="block italic text-primary animate-slide-up opacity-0 [animation-delay:300ms] [animation-fill-mode:forwards]">You Can Trust.</span>
          </h1>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full animate-reveal opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden sm:block">
        <div className="w-8 h-12 border-2 border-white/40 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
