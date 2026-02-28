
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

export function DoctorProfile() {
  const doctorImg = PlaceHolderImages.find(img => img.id === "doctor-portrait");

  const qualifications = [
    "MD in Internal Medicine",
    "20+ Years of Experience",
    "Specialist in Family Health",
    "Fellowship in Cardiology",
    "International Health Speaker",
    "Research Head for Local Health Board"
  ];

  return (
    <section id="doctor" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:space-x-16">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="relative">
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-secondary/20 rounded-2xl -z-10"></div>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={doctorImg?.imageUrl || ""}
                  alt="Dr. Subodh Kulkarni"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  data-ai-hint="doctor professional"
                />
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">The Doctor Behind the Care</h2>
            <h3 className="text-3xl font-headline font-bold text-foreground sm:text-4xl mb-6">Dr. Subodh Kulkarni</h3>
            <div className="flex gap-2 mb-8">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none py-1 px-4">Internal Medicine</Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none py-1 px-4">Cardiology</Badge>
            </div>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Dr. Subodh Kulkarni is a renowned physician with over two decades of experience in internal medicine and family healthcare. Known for his compassionate approach and meticulous diagnosis, he has helped thousands of patients achieve better health outcomes through personalized care plans.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              "My mission is to provide accessible, high-quality medical care to every individual who walks through our clinic doors. I believe in treating the person, not just the symptom."
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualifications.map((q, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-foreground">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
