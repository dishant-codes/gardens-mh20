import { Sprout, TreePine, Scissors, Droplets } from "lucide-react";

const services = [
  {
    icon: TreePine,
    title: "Landscape Design",
    description: "Custom landscape designs tailored to your vision and space requirements."
  },
  {
    icon: Sprout,
    title: "Garden Installation",
    description: "Professional installation of gardens, from planning to planting."
  },
  {
    icon: Scissors,
    title: "Lawn Maintenance",
    description: "Regular lawn care services to keep your grass healthy and beautiful."
  },
  {
    icon: Droplets,
    title: "Irrigation Systems",
    description: "Smart irrigation solutions for efficient water management."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive landscaping solutions for residential and commercial properties
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-6 sm:p-8 bg-card rounded-2xl border border-border hover:shadow-[var(--shadow-card)] transition-all duration-300 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
