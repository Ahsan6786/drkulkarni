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
          className="object-cover brightness-[0.7] scale-100 animate-fade-in"
          priority
        />
      </div>

      {/* Content Overlay - Clean Minimal Text */}
      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] mb-6 drop-shadow-sm">
            <span className="block animate-slide-up opacity-0 [animation-fill-mode:forwards]"> Professional Care</span>
            <span className="block italic text-primary animate-slide-up opacity-0 [animation-delay:300ms] [animation-fill-mode:forwards]">You Can Trust.</span>
          </h1>
          <div className="w-16 h-1.5 bg-primary mx-auto rounded-full animate-reveal opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]"></div>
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
