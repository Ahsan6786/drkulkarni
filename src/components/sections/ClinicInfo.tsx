"use client";

import { MapPin, Phone, Mail, Clock, ExternalLink, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ClinicInfo() {
  const workingHours = [
    { day: "Monday - Friday", time: "9:00 AM - 1:00 PM, 5:00 PM - 9:00 PM" },
    { day: "Saturday", time: "9:00 AM - 1:00 PM" },
    { day: "Sunday", time: "Closed (Emergency only)" },
  ];

  return (
    <section id="location" className="py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 animate-reveal">
            <div className="relative group">
              <div className="absolute -inset-10 bg-primary/5 rounded-[4rem] -z-10 transition-transform group-hover:scale-105 duration-700"></div>
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-white h-[600px] relative">
                <Image
                  src="/clinic.jpeg"
                  alt="Clinic Exterior"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-md p-8 rounded-[2rem] shadow-2xl flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div>
                    <p className="font-black text-2xl text-foreground mb-1">Clinic Entrance</p>
                    <p className="text-muted-foreground font-medium">Silver Heights, Deccan, Pune</p>
                  </div>
                  <Button size="icon" className="h-16 w-16 rounded-full shadow-lg hover:scale-110 transition-transform" asChild>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                      <Navigation className="h-6 w-6" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-12 animate-reveal [animation-delay:300ms]">
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-primary mb-6">Patient Access</h2>
              <h3 className="text-5xl font-headline font-black text-foreground sm:text-6xl mb-8 leading-tight">Visit Our Modern <br />Facility in Deccan</h3>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Our clinic is designed to offer a calm, healing environment. Located centrally in Pune with dedicated parking and accessibility features.
              </p>
            </div>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-8 group">
                <div className="bg-primary/5 p-6 rounded-[2rem] text-primary border border-primary/10 transition-colors group-hover:bg-primary group-hover:text-white duration-500">
                  <MapPin className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-3 tracking-tight">Location Address</h4>
                  <p className="text-muted-foreground text-xl font-light leading-relaxed">
                    Flat No. 102, Silver Heights Apartments, <br />
                    Deccan, Pune, Maharashtra - 411004
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-8 group">
                <div className="bg-primary/5 p-6 rounded-[2rem] text-primary border border-primary/10 transition-colors group-hover:bg-primary group-hover:text-white duration-500">
                  <Clock className="h-8 w-8" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-black text-2xl mb-6 tracking-tight">Clinical Hours</h4>
                  <div className="space-y-4">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-lg pb-4 border-b border-dashed border-primary/20">
                        <span className="font-bold text-foreground/80">{h.day}</span>
                        <span className="text-primary font-black">{h.time}</span>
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