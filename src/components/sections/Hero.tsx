
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Phone, ArrowRight } from "lucide-react";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-clinic");

  return (
    <section className="relative overflow-hidden bg-background py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="sm:text-center lg:col-span-6 lg:text-left flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
              <span className="block text-primary">Professional Care</span>
              <span className="block text-secondary">You Can Trust.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Welcome to Kulkarni Clinic Online, where Dr. Subodh Kulkarni provides comprehensive healthcare services with a patient-first approach. We are committed to your family's health and well-being.
            </p>
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="px-8 py-6 text-lg font-bold shadow-lg hover:scale-105 transition-transform bg-primary">
                <Link href="#appointment">
                  Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 py-6 text-lg font-bold border-2 border-primary text-primary hover:bg-primary/5">
                <Link href="tel:+919876543210">
                  <Phone className="mr-2 h-5 w-5" /> Call Clinic
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4 text-sm text-muted-foreground">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="User" />
                  </div>
                ))}
              </div>
              <p>Trusted by over 5,000+ local families</p>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[500px] lg:max-w-none">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-primary/20 to-secondary/20 blur-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src={heroImg?.imageUrl || ""}
                  alt={heroImg?.description || "Clinic"}
                  width={600}
                  height={450}
                  className="object-cover w-full h-auto"
                  priority
                  data-ai-hint="medical clinic"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border hidden sm:block">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Status</p>
                    <p className="font-bold text-foreground">Clinic Open Now</p>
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
