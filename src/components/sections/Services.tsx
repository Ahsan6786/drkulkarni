import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Stethoscope, Heart, Baby, Activity, ShieldCheck, Thermometer, ChevronRight } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "General Consultation",
      description: "Comprehensive routine health checkups and diagnostics for patients of all ages.",
      icon: <Stethoscope className="h-10 w-10" />,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Pediatric Care",
      description: "Gentle and specialized medical attention for infants, children, and growing adolescents.",
      icon: <Baby className="h-10 w-10" />,
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      title: "Cardiology Services",
      description: "Advanced heart health monitoring including ECG and dedicated cardiovascular consultations.",
      icon: <Heart className="h-10 w-10" />,
      color: "bg-red-500/10 text-red-600",
    },
    {
      title: "Chronic Care",
      description: "Personalized management strategies for long-term conditions like diabetes and hypertension.",
      icon: <Activity className="h-10 w-10" />,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: "Preventive Medicine",
      description: "Comprehensive vaccinations and wellness programs designed to safeguard your family's future.",
      icon: <ShieldCheck className="h-10 w-10" />,
      color: "bg-indigo-500/10 text-indigo-600",
    },
    {
      title: "Emergency Care",
      description: "Rapid response first-aid and critical care for your most urgent medical requirements.",
      icon: <Thermometer className="h-10 w-10" />,
      color: "bg-orange-500/10 text-orange-600",
    },
  ];

  return (
    <section id="services" className="bg-white py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-24 animate-reveal">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-6">Expertise & Specializations</h2>
          <h3 className="text-4xl font-headline font-extrabold text-foreground sm:text-6xl mb-8 leading-tight">
            Comprehensive Care for Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Total Wellbeing.</span>
          </h3>
          <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
            Combining years of clinical experience with modern medical technology to provide you with the highest standard of care.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`animate-reveal opacity-0`} 
              style={{ animationDelay: `${(index + 1) * 150}ms`, animationFillMode: 'forwards' }}
            >
              <Card className="group relative h-full border-none shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 bg-white rounded-[2.5rem] overflow-hidden p-4">
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                  <ChevronRight className="h-12 w-12 text-primary" />
                </div>
                
                <CardHeader className="pt-10 pb-6 px-8 flex flex-col items-start space-y-6">
                  <div className={`p-5 rounded-3xl ${service.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="px-8 pb-10">
                  <p className="text-muted-foreground text-lg leading-relaxed font-light">
                    {service.description}
                  </p>
                </CardContent>
                
                <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-primary transition-all duration-500 group-hover:w-full"></div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}