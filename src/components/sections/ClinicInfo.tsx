"use client";

import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ClinicInfo() {
  const workingHours = [
    { day: "Monday - Friday", time: "9:00 AM - 1:00 PM, 5:00 PM - 9:00 PM" },
    { day: "Saturday", time: "9:00 AM - 1:00 PM" },
    { day: "Sunday", time: "Closed (Emergency only)" },
  ];

  return (
    <section id="location" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] -z-10 transition-transform group-hover:scale-105 duration-500"></div>
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white h-[500px] relative">
                <Image
                  src="/clinic.jpeg"
                  alt="Clinic Exterior"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg flex justify-between items-center">
                  <div>
                    <p className="font-bold text-foreground">Clinic Entrance</p>
                    <p className="text-sm text-muted-foreground">Silver Heights, Pune</p>
                  </div>
                  <Button size="sm" variant="ghost" className="rounded-full" asChild>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Location</h2>
              <h3 className="text-4xl font-headline font-bold text-foreground sm:text-5xl mb-6">Find Our Clinic</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Located in the heart of Deccan, our clinic is easily accessible with ample parking and modern amenities for patients.
              </p>
            </div>
            
            <div className="grid gap-8">
              <div className="flex items-start space-x-5">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary border border-primary/10">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Clinic Address</h4>
                  <p className="text-muted-foreground text-lg">
                    Flat No. 102, Silver Heights Apartments, <br />
                    Deccan, Pune, Maharashtra - 411004
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary border border-primary/10">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-xl mb-4">Working Hours</h4>
                  <div className="space-y-3">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between w-full max-w-md text-base py-2 border-b border-dashed">
                        <span className="font-semibold text-foreground/80">{h.day}</span>
                        <span className="text-primary font-medium">{h.time}</span>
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