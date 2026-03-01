import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award, Star } from "lucide-react";

export function DoctorProfile() {
  const qualifications = [
    "MD in Internal Medicine",
    "20+ Years Excellence",
    "Family Health Expert",
    "Fellowship in Cardiology",
    "Research Head",
    "Patient's Choice Award"
  ];

  return (
    <section id="doctor" className="py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:space-x-24">
          <div className="lg:w-1/2 mb-16 lg:mb-0 animate-reveal">
            <div className="relative group">
              <div className="absolute -inset-6 bg-white rounded-[3rem] shadow-xl transition-transform group-hover:scale-[1.02] duration-500"></div>
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white relative z-10 aspect-[4/5]">
                <Image
                  src="/hero.jpeg" 
                  alt="Dr. Subodh Kulkarni"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-8 right-8 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-xl flex items-center space-x-3 border border-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                  <span className="text-sm font-black tracking-tight uppercase">Top Physician 2024</span>
                </div>
                <div className="absolute bottom-8 left-8 bg-primary text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-3">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="text-sm font-bold italic">20+ Years Excellence</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-10 animate-reveal [animation-delay:300ms]">
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-primary mb-6">Founder & Director</h2>
              <h3 className="text-5xl font-headline font-black text-foreground sm:text-7xl mb-8 leading-[1.1]">
                Meet Your Physician: <br />
                <span className="text-primary italic">Dr. Subodh Kulkarni</span>
              </h3>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <Badge className="bg-white text-primary hover:bg-white border-none shadow-sm py-3 px-8 rounded-full text-sm font-black tracking-tight">Internal Medicine</Badge>
                <Badge className="bg-white text-primary hover:bg-white border-none shadow-sm py-3 px-8 rounded-full text-sm font-black tracking-tight">Cardiology</Badge>
                <Badge className="bg-white text-primary hover:bg-white border-none shadow-sm py-3 px-8 rounded-full text-sm font-black tracking-tight">Primary Care</Badge>
              </div>
              
              <p className="text-2xl text-muted-foreground/80 leading-relaxed font-light italic border-l-4 border-primary pl-8 py-2">
                "Healthcare is built on trust. My lifelong mission is to provide every patient with transparent, ethical, and compassionate medical expertise."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-white/70 backdrop-blur-sm p-12 rounded-[3rem] border border-white shadow-sm transition-all hover:shadow-xl duration-500">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center space-x-5 group">
                  <div className="bg-primary text-white p-1.5 rounded-full transition-transform group-hover:scale-110">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="font-bold text-xl text-foreground/80 tracking-tight">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}