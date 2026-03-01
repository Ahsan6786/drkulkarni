import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award } from "lucide-react";

export function DoctorProfile() {
  const doctorImg = PlaceHolderImages.find(img => img.id === "doctor-portrait");

  const qualifications = [
    "MD in Internal Medicine",
    "20+ Years Excellence",
    "Family Health Expert",
    "Fellowship in Cardiology",
    "Research Head",
    "Patient's Choice Award"
  ];

  return (
    <section id="doctor" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:space-x-24">
          <div className="lg:w-1/2 mb-16 lg:mb-0">
            <div className="relative">
              <div className="absolute top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white relative z-10">
                <Image
                  src={doctorImg?.imageUrl || ""}
                  alt="Dr. Subodh Kulkarni"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  data-ai-hint="doctor professional"
                />
                <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-sm font-bold">Top Physician 2024</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Dedicated to You</h2>
            <h3 className="text-4xl font-headline font-bold text-foreground sm:text-5xl mb-8 leading-tight">Meet Your Doctor: <br />Dr. Subodh Kulkarni</h3>
            <div className="flex flex-wrap gap-3 mb-10">
              <Badge className="bg-white text-primary hover:bg-white border shadow-sm py-2 px-6 rounded-full text-sm font-bold">Internal Medicine</Badge>
              <Badge className="bg-white text-primary hover:bg-white border shadow-sm py-2 px-6 rounded-full text-sm font-bold">Cardiology</Badge>
              <Badge className="bg-white text-primary hover:bg-white border shadow-sm py-2 px-6 rounded-full text-sm font-bold">Primary Care</Badge>
            </div>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-light italic">
              "Every patient is a unique story. My goal is to listen, understand, and provide a path to wellness that respects your lifestyle and needs."
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/50 p-8 rounded-[2rem] border border-white shadow-sm">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center space-x-4">
                  <div className="bg-primary text-white p-1 rounded-full">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-foreground/80">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}