"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ClinicInfo() {
  const workingHours = [
    { day: "Mon - Fri", time: "9 AM - 1 PM, 5 PM - 9 PM" },
    { day: "Saturday", time: "9 AM - 1 PM" },
    { day: "Sunday", time: "Closed" },
  ];

  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Silver+Heights+Apartments+Deccan+Pune+411004";

  return (
    <section id="location" className="py-24 lg:py-32 bg-white border-t border-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8 animate-reveal">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4">Visit Us</h2>
              <h3 className="text-3xl font-headline font-black text-foreground sm:text-5xl mb-6 tracking-tight">Modern Facility in Deccan</h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Centrally located in Pune with dedicated parking and a healing atmosphere designed for patient comfort.
              </p>
            </div>
            
            <div className="space-y-6">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start space-x-4 group p-4 hover:bg-gray-50 rounded-[2rem] transition-colors">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Clinic Address</h4>
                  <p className="text-muted-foreground font-light text-base">
                    Silver Heights Apartments, Deccan, <br />
                    Pune, Maharashtra - 411004
                  </p>
                </div>
              </a>

              <div className="flex items-start space-x-4 p-4">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-lg mb-3">Clinical Hours</h4>
                  <div className="space-y-2">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between text-sm sm:text-base border-b border-gray-50 pb-2 last:border-0">
                        <span className="font-medium text-foreground/70">{h.day}</span>
                        <span className="text-primary font-bold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-reveal [animation-delay:300ms]">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[400px] sm:h-[500px]">
              <Image
                src="/clinic.jpeg"
                alt="Clinic Interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-[2rem] shadow-xl flex justify-between items-center">
                <div>
                  <p className="font-bold text-lg">Silver Heights</p>
                  <p className="text-muted-foreground text-xs uppercase font-black tracking-widest">Main Entrance</p>
                </div>
                <Button size="icon" className="h-12 w-12 rounded-full shadow-lg" asChild>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
