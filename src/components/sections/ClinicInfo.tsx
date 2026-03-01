"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ClinicInfo() {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Silver+Heights+Apartments+Deccan+Pune+411004";

  return (
    <section id="location" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="space-y-12 animate-fade-up">
            <div>
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Location</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">Our Clinic</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Silver Heights, Deccan, Pune. <br />Centrally located with patient parking.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-6 group">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-muted-foreground text-sm font-light">
                    Silver Heights, Deccan, Pune - 411004
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary font-bold mt-2 text-xs uppercase tracking-widest" asChild>
                    <a href={mapsUrl} target="_blank">Get Directions</a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-lg mb-4">Hours</h4>
                  <div className="space-y-2 max-w-xs">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Mon - Fri</span>
                      <span className="font-bold">9-1, 5-9</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="font-bold">9 AM - 1 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-up delay-200">
            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl aspect-square lg:aspect-[4/3] border-[12px] border-white group">
              <Image
                src="/clinic.jpeg"
                alt="Clinic"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <Button size="lg" className="w-full h-16 rounded-full shadow-2xl bg-white text-black hover:bg-gray-100 font-bold" asChild>
                  <a href={mapsUrl} target="_blank">
                    <Navigation className="mr-2 h-5 w-5" />
                    Open in Maps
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
