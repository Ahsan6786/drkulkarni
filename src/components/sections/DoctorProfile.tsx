import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award } from "lucide-react";

export function DoctorProfile() {
  const qualifications = [
    "MD in Internal Medicine",
    "20+ Years Experience",
    "Family Health Specialist",
    "Cardiology Fellowship"
  ];

  return (
    <section id="doctor" className="py-24 md:py-32 bg-gray-50/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="w-full lg:w-1/2 max-w-md animate-fade-up">
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl bg-white p-3 rotate-1 hover:rotate-0 transition-transform duration-700">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                  <Image
                    src="/hero.jpeg" 
                    alt="Dr. Subodh Kulkarni"
                    fill
                    className="object-cover scale-105"
                  />
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Top Specialist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-8 animate-fade-up delay-200">
            <div>
              <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Lead Physician</span>
              <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
                Dr. Subodh Kulkarni
              </h2>
              
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-xs font-semibold">Internal Medicine</Badge>
                <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-xs font-semibold">Primary Care</Badge>
              </div>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light italic border-l-4 border-primary/20 pl-8 mb-10">
                "Healthcare is built on trust. My mission is to provide every patient with ethical and compassionate medical expertise."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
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