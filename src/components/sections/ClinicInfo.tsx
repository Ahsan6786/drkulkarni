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
    <section id="location" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="space-y-10 animate-fade-up">
            <div>
              <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Visit Us</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">Modern Clinic in Deccan</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Centrally located with dedicated parking and a healing atmosphere.
              </p>
            </div>
            
            <div className="space-y-4">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-6 p-6 hover:bg-gray-50 rounded-[2rem] transition-all group border border-transparent hover:border-gray-100">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-muted-foreground font-light">
                    Silver Heights Apartments, Deccan, <br />
                    Pune, Maharashtra - 411004
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-6 p-6">
                <div className="bg-primary/10 p-4 rounded-2xl text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-lg mb-4">Hours</h4>
                  <div className="space-y-3">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between text-sm sm:text-base pb-2 border-b border-gray-50 last:border-0">
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className="text-primary font-bold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-up delay-200">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-[600px] border-[12px] border-white">
              <Image
                src="/clinic.jpeg"
                alt="Clinic Interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-[2rem] shadow-xl flex justify-between items-center">
                <div>
                  <p className="font-bold text-xl">Silver Heights</p>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">Main Entrance</p>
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