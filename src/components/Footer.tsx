import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold">GreenScape</span>
          </div>
          
          <div className="text-center md:text-left">
            <p className="text-primary-foreground/80">
              © 2024 GreenScape Landscaping. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
