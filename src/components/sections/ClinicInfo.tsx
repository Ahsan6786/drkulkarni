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
    <section id="location" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1 animate-reveal">
            <div className="relative group">
              <div className="absolute -inset-4 sm:-inset-10 bg-primary/5 rounded-[2.5rem] sm:rounded-[4rem] -z-10 transition-transform group-hover:scale-105 duration-700"></div>
              <div className="rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-[8px] sm:border-[16px] border-white h-[400px] sm:h-[600px] relative">
                <Image
                  src="/clinic.jpeg"
                  alt="Kulkarni Clinic Entrance"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-10 sm:left-10 sm:right-10 bg-white/95 backdrop-blur-md p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="max-w-[70%]">
                    <p className="font-black text-lg sm:text-2xl text-foreground mb-1">Clinic Entrance</p>
                    <p className="text-muted-foreground text-xs sm:text-sm font-medium truncate">Silver Heights, Deccan, Pune</p>
                  </div>
                  <Button size="icon" className="h-10 w-10 sm:h-16 sm:w-16 rounded-full shadow-lg hover:scale-110 transition-transform shrink-0" asChild>
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation className="h-5 w-5 sm:h-6 sm:w-6" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8 lg:space-y-12 animate-reveal [animation-delay:300ms]">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 lg:mb-6">Patient Access</h2>
              <h3 className="text-4xl font-headline font-black text-foreground sm:text-6xl mb-6 lg:mb-8 leading-tight">Visit Our Modern Facility in Deccan</h3>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed font-light">
                Our clinic is designed to offer a calm, healing environment. Located centrally in Pune with dedicated parking and accessibility features.
              </p>
            </div>
            
            <div className="space-y-8 lg:space-y-10">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start space-x-4 lg:space-x-8 group cursor-pointer">
                <div className="bg-primary/5 p-4 lg:p-6 rounded-2xl lg:rounded-[2rem] text-primary border border-primary/10 transition-colors group-hover:bg-primary group-hover:text-white duration-500 shrink-0">
                  <MapPin className="h-6 w-6 lg:h-8 lg:h-8" />
                </div>
                <div>
                  <h4 className="font-black text-xl lg:text-2xl mb-2 lg:mb-3 tracking-tight group-hover:text-primary transition-colors">Location Address</h4>
                  <p className="text-muted-foreground text-lg lg:text-xl font-light leading-relaxed">
                    Flat No. 102, Silver Heights Apartments, <br />
                    Deccan, Pune, Maharashtra - 411004
                  </p>
                </div>
              </a>

              <div className="flex items-start space-x-4 lg:space-x-8 group">
                <div className="bg-primary/5 p-4 lg:p-6 rounded-2xl lg:rounded-[2rem] text-primary border border-primary/10 transition-colors group-hover:bg-primary group-hover:text-white duration-500 shrink-0">
                  <Clock className="h-6 w-6 lg:h-8 lg:h-8" />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-black text-xl lg:text-2xl mb-4 lg:mb-6 tracking-tight">Clinical Hours</h4>
                  <div className="space-y-3">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-sm lg:text-lg pb-3 border-b border-dashed border-primary/20">
                        <span className="font-bold text-foreground/80">{h.day}</span>
                        <span className="text-primary font-black ml-4 text-right">{h.time}</span>
                      </div>
                    ))}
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
