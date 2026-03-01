
"use client";

import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Rajesh Patil",
      text: "Excellent treatment and very transparent advice. Dr. Kulkarni takes the time to explain everything clearly. Highly professional setup.",
      location: "Pune"
    },
    {
      name: "Sunita Deshpande",
      text: "The clinic is very clean and the staff is extremely professional. Best family doctor in the Deccan area for generations.",
      location: "Kothrud"
    },
    {
      name: "Amit Kulkarni",
      text: "Highly recommended for chronic issues. My father's diabetes is much better now under Doctor's guidance. Truly trustworthy.",
      location: "Shivajinagar"
    }
  ];

  return (
    <section className="py-24 md:py-40 bg-gray-50/40">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 animate-fade-up">
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
            <span className="ml-3 font-bold text-lg">4.8 / 5.0</span>
          </div>
          <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Patient Stories</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">Voices of Trust.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between animate-fade-up group hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              <div className="space-y-6">
                <Quote className="text-primary/20 w-10 h-10" />
                <p className="text-lg text-muted-foreground font-light leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
              <div className="mt-10 pt-6 border-t border-gray-50">
                <h4 className="font-bold text-foreground">{review.name}</h4>
                <p className="text-xs text-primary font-bold uppercase tracking-widest mt-1 opacity-60">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
