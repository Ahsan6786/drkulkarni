import { Stethoscope, Heart, Baby, Activity, ShieldCheck, Thermometer } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "General Checkup",
      description: "Routine health monitoring.",
      icon: <Stethoscope className="h-6 w-6" />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pediatric Care",
      description: "Specialized child health.",
      icon: <Baby className="h-6 w-6" />,
      color: "bg-pink-50 text-pink-600",
    },
    {
      title: "Cardiology",
      description: "Heart health expertise.",
      icon: <Heart className="h-6 w-6" />,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Chronic Care",
      description: "Diabetes management.",
      icon: <Activity className="h-6 w-6" />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Vaccination",
      description: "Modern immunization.",
      icon: <ShieldCheck className="h-6 w-6" />,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Emergency",
      description: "Urgent clinical guidance.",
      icon: <Thermometer className="h-6 w-6" />,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <section id="services" className="bg-white py-24 md:py-40">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 md:mb-24 animate-fade-up">
          <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
            High-End Medical Care.
          </h2>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-6 md:p-10 rounded-[2rem] bg-gray-50/50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-2xl transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
