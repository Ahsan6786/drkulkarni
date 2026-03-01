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
    <section id="doctor" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:gap-20">
          <div className="lg:w-5/12 mb-12 lg:mb-0 animate-reveal">
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] relative">
                <Image
                  src="/hero.jpeg" 
                  alt="Dr. Subodh Kulkarni"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-5 py-2 rounded-full shadow-lg flex items-center gap-2 border border-gray-100">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-xs font-black tracking-tight uppercase">Top Physician</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-7/12 space-y-8 animate-reveal [animation-delay:300ms]">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4">The Lead Physician</h2>
              <h3 className="text-4xl font-headline font-black text-foreground sm:text-6xl mb-6 tracking-tighter">
                Dr. Subodh Kulkarni
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="outline" className="border-gray-200 px-4 py-2 rounded-full text-xs font-bold">Internal Medicine</Badge>
                <Badge variant="outline" className="border-gray-200 px-4 py-2 rounded-full text-xs font-bold">Primary Care</Badge>
              </div>
              
              <p className="text-xl lg:text-2xl text-foreground/70 leading-relaxed font-light italic border-l-2 border-primary/30 pl-6">
                "Healthcare is built on trust. My mission is to provide every patient with ethical and compassionate medical expertise."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-bold text-base text-foreground/80">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
