
"use client";

import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ClinicInfo() {
  const workingHours = [
    { day: "Monday - Friday", time: "9:00 AM - 1:00 PM, 5:00 PM - 9:00 PM" },
    { day: "Saturday", time: "9:00 AM - 1:00 PM" },
    { day: "Sunday", time: "Closed (Available for Emergencies)" },
  ];

  return (
    <section id="location" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Visit Us</h2>
            <h3 className="text-3xl font-headline font-bold text-foreground sm:text-4xl mb-8">Location & Working Hours</h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Clinic Address</h4>
                  <p className="text-muted-foreground">
                    Flat No. 102, Silver Heights Apartments, <br />
                    Near Central Hospital, Deccan, <br />
                    Pune, Maharashtra - 411004
                  </p>
                  <Button variant="link" className="p-0 h-auto mt-2 text-primary font-bold" asChild>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                      Get Directions <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Contact Details</h4>
                  <p className="text-muted-foreground">Appointments: +91 98765 43210</p>
                  <p className="text-muted-foreground">General Enquiry: +91 20 2345 6789</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4">Working Hours</h4>
                  <div className="space-y-2">
                    {workingHours.map((h, i) => (
                      <div key={i} className="flex justify-between w-full max-w-xs text-sm">
                        <span className="font-medium text-foreground">{h.day}</span>
                        <span className="text-muted-foreground">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl overflow-hidden shadow-xl border-8 border-white h-[450px] relative bg-muted flex items-center justify-center">
            {/* Using an Iframe placeholder for the map since no key/specific link was provided */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.3897711927764!2d73.8447834752044!3d18.51130638258327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c065f4255555%3A0x1d35a8f4c47b59e!2sDeccan%20Gymkhana%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
