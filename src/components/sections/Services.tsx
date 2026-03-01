import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Stethoscope, Heart, Baby, Activity, ShieldCheck, Thermometer } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "General Checkup",
      description: "Routine health diagnostics and comprehensive body checkups.",
      icon: <Stethoscope className="h-8 w-8" />,
      color: "text-blue-500",
    },
    {
      title: "Pediatric Care",
      description: "Specialized medical attention for infants and growing children.",
      icon: <Baby className="h-8 w-8" />,
      color: "text-pink-500",
    },
    {
      title: "Cardiology",
      description: "Advanced heart health monitoring and dedicated consultations.",
      icon: <Heart className="h-8 w-8" />,
      color: "text-red-500",
    },
    {
      title: "Chronic Care",
      description: "Management for conditions like diabetes and hypertension.",
      icon: <Activity className="h-8 w-8" />,
      color: "text-emerald-500",
    },
    {
      title: "Vaccination",
      description: "Protecting your family through modern immunization programs.",
      icon: <ShieldCheck className="h-8 w-8" />,
      color: "text-indigo-500",
    },
    {
      title: "Emergency Support",
      description: "Rapid clinical guidance for your urgent medical requirements.",
      icon: <Thermometer className="h-8 w-8" />,
      color: "text-orange-500",
    },
  ];

  return (
    <section id="services" className="bg-white py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-20 animate-reveal">
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-4">Our Expertise</h2>
          <h3 className="text-3xl font-headline font-black text-foreground sm:text-5xl mb-6 tracking-tight">
            Specialized Care for Your Health.
          </h3>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Combining clinical experience with modern medicine to provide ethical and transparent healthcare.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="animate-reveal opacity-0" 
              style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
            >
              <Card className="group h-full border border-gray-100 shadow-none hover:shadow-xl hover:border-primary/20 transition-all duration-500 bg-white rounded-[2rem] p-4 text-center">
                <CardHeader className="pt-8 pb-4 flex flex-col items-center space-y-4">
                  <div className={`p-4 rounded-2xl bg-gray-50 transition-colors group-hover:bg-primary/5 ${service.color}`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-8">
                  <p className="text-muted-foreground text-base leading-relaxed font-light">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
