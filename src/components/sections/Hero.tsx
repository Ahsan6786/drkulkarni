import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          <div className="sm:text-center lg:col-span-6 lg:text-left flex flex-col justify-center animate-slide-up">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 w-fit mx-auto lg:mx-0">
              <ShieldCheck className="h-4 w-4" />
              <span>Certified Healthcare Provider</span>
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl font-headline leading-tight">
              Professional Care <br />
              <span className="text-primary italic">You Can Trust.</span>
            </h1>
            <p className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience personalized medical services with Dr. Subodh Kulkarni. 
              Modern diagnostics meet compassionate care for your entire family.
            </p>
            <div className="mt-12 sm:flex sm:justify-center lg:justify-start gap-6">
              <Button asChild size="lg" className="px-10 py-7 text-lg font-bold shadow-xl hover:scale-105 transition-all rounded-full bg-primary">
                <Link href="#appointment">
                  Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-10 py-7 text-lg font-bold border-2 rounded-full hover:bg-muted/50 transition-all">
                <Link href="tel:+919876543210">
                  <Phone className="mr-2 h-5 w-5" /> Call Clinic
                </Link>
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center lg:justify-start space-x-6 text-sm text-muted-foreground border-t pt-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-muted overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/40/40`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="font-medium text-foreground/80">Trusted by over <span className="text-primary font-bold">5,000+</span> local families</p>
            </div>
          </div>
          <div className="mt-16 lg:mt-0 lg:col-span-6 relative animate-fade-in">
            <div className="relative mx-auto max-w-[550px] lg:max-w-none">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-primary/10 to-transparent blur-3xl"></div>
              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border-8 border-white">
                <Image
                  src="/hero.jpeg"
                  alt="Modern Clinic Interior"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[500px]"
                  priority
                />
              </div>
              <div className="absolute -bottom-10 -right-6 bg-white p-6 rounded-2xl shadow-2xl border hidden sm:block">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <div className="h-4 w-4 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Clinic Status</p>
                    <p className="font-bold text-foreground text-lg">Accepting Patients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}