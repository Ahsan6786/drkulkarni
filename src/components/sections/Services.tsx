import { Stethoscope, Heart, Baby, Activity, ShieldCheck, Thermometer } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "General Checkup",
      description: "Comprehensive health diagnostics and routine monitoring.",
      icon: <Stethoscope className="h-7 w-7" />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pediatric Care",
      description: "Specialized attention for infants and growing children.",
      icon: <Baby className="h-7 w-7" />,
      color: "bg-pink-50 text-pink-600",
    },
    {
      title: "Cardiology",
      description: "Heart health monitoring and specialized consultations.",
      icon: <Heart className="h-7 w-7" />,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Chronic Care",
      description: "Expert management for diabetes and hypertension.",
      icon: <Activity className="h-7 w-7" />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Vaccination",
      description: "Modern immunization programs for all age groups.",
      icon: <ShieldCheck className="h-7 w-7" />,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Emergency",
      description: "Prompt clinical guidance for urgent medical needs.",
      icon: <Thermometer className="h-7 w-7" />,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center mb-16 md:mb-24">
          <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block animate-fade-up">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight animate-fade-up delay-100">
            Specialized Care for Your Health.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-[2.5rem] bg-gray-50/50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}