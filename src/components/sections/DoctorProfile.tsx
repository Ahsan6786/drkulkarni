import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award } from "lucide-react";

export function DoctorProfile() {
  const qualifications = [
    "MD - Internal Medicine",
    "20+ Years Excellence",
    "Family Health Specialist",
    "Cardiology Fellow"
  ];

  return (
    <section id="doctor" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          <div className="w-full lg:w-5/12 animate-fade-up">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5] bg-gray-100">
              <Image
                src="/hero.jpeg" 
                alt="Dr. Subodh Kulkarni"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-5 py-2.5 rounded-full shadow-xl flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Board Certified</span>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-7/12 space-y-10 animate-fade-up delay-200">
            <div>
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 block">The Specialist</span>
              <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 tracking-tight">
                Dr. Subodh Kulkarni
              </h2>
              
              <div className="flex flex-wrap gap-3 mb-10">
                <Badge variant="secondary" className="px-5 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest">Internal Medicine</Badge>
                <Badge variant="secondary" className="px-5 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest">Primary Care</Badge>
              </div>
              
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light italic border-l-2 border-primary/30 pl-8">
                "Modern healthcare focused on transparency and trust."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center gap-4 p-5 bg-gray-50/50 rounded-2xl border border-gray-100/50">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold text-sm text-foreground">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
