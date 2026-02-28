
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Stethoscope, Heart, Baby, Activity, ShieldCheck, Thermometer } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "General Consultation",
      description: "Routine health checkups and diagnosis for all age groups.",
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
    },
    {
      title: "Pediatric Care",
      description: "Specialized medical attention for infants, children, and adolescents.",
      icon: <Baby className="h-8 w-8 text-primary" />,
    },
    {
      title: "Cardiology Services",
      description: "Heart health monitoring, ECG, and cardiovascular consultations.",
      icon: <Heart className="h-8 w-8 text-primary" />,
    },
    {
      title: "Chronic Care",
      description: "Management of long-term conditions like diabetes and hypertension.",
      icon: <Activity className="h-8 w-8 text-primary" />,
    },
    {
      title: "Preventive Medicine",
      description: "Vaccinations and wellness programs to keep you and your family healthy.",
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    },
    {
      title: "Emergency Services",
      description: "Immediate first-aid and critical care for urgent medical needs.",
      icon: <Thermometer className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <section id="services" className="bg-muted/50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Our Expertise</h2>
          <h3 className="text-3xl font-headline font-bold text-foreground sm:text-4xl mb-6">Medical Services We Provide</h3>
          <p className="text-lg text-muted-foreground">
            We offer a wide range of specialized services designed to meet the unique needs of every patient.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <CardHeader className="flex flex-col items-center pt-8">
                <div className="mb-4 rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-8">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
