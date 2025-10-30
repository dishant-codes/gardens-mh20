import { useState } from "react";
import { Button } from "@/components/ui/button";
import commercial1 from "@/assets/commercial-1.jpg";
import residential1 from "@/assets/residential-1.jpg";
import lawn1 from "@/assets/lawn-1.jpg";
import vertical1 from "@/assets/vertical-1.jpg";
import commercial2 from "@/assets/commercial-2.jpg";
import residential2 from "@/assets/residential-2.jpg";
import lawn2 from "@/assets/lawn-2.jpg";
import vertical2 from "@/assets/vertical-2.jpg";

type Category = "all" | "commercial" | "residential" | "lawn" | "vertical";

const portfolioItems = [
  { id: 1, category: "commercial", title: "Corporate Office Garden", image: commercial1 },
  { id: 2, category: "residential", title: "Modern Home Landscape", image: residential1 },
  { id: 3, category: "lawn", title: "Pristine Lawn Care", image: lawn1 },
  { id: 4, category: "vertical", title: "Living Wall Installation", image: vertical1 },
  { id: 5, category: "commercial", title: "Restaurant Patio", image: commercial2 },
  { id: 6, category: "residential", title: "Backyard Oasis", image: residential2 },
  { id: 7, category: "lawn", title: "Sports Field Maintenance", image: lawn2 },
  { id: 8, category: "vertical", title: "Indoor Green Wall", image: vertical2 },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "commercial", label: "Commercial Gardens" },
  { id: "residential", label: "Residential Gardens" },
  { id: "lawn", label: "Lawn Gardens" },
  { id: "vertical", label: "Vertical Gardens" },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems = activeCategory === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of landscaping projects
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id as Category)}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={
                activeCategory === category.id 
                  ? "bg-primary text-primary-foreground" 
                  : "border-primary text-primary hover:bg-secondary"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-all duration-300 animate-in fade-in zoom-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-200 capitalize">{item.category} Project</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
