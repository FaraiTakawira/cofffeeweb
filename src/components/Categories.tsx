import ScrollReveal from "./ScrollReveal";
import { FileDown } from "lucide-react";
import categorySalad from "@/assets/category-salad.png";
import categorySandwich from "@/assets/category-sandwich.png";
import categoryBreakfast from "@/assets/category-breakfast.png";

const categories = [
  {
    name: "Vars Slaaie",
    image: categorySalad,
  },
  {
    name: "Toebroodjies",
    image: categorySandwich,
  },
  {
    name: "Ontbyt",
    image: categoryBreakfast,
  },
];

const Categories = () => {
  return (
    <section id="menu" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-2 md:mb-4 italic">
            Vind en Kry
          </h2>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-10 md:mb-16">
            Wat Jy Liefhet
          </h2>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <ScrollReveal key={category.name} delay={index * 0.15}>
              <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center overflow-hidden mb-4 md:mb-6 group-hover:scale-105 transition-transform duration-500 bg-[#2d5a3d]">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-40 h-40 md:w-52 md:h-52 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-primary">{category.name}</h3>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Menu Download Buttons */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12 md:mt-16">
            <a
              href="/menus/English_Menu.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-primary text-cream rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <FileDown className="w-5 h-5 group-hover:animate-bounce" />
              <span className="font-medium text-lg">English Menu</span>
            </a>
            <a
              href="/menus/Afrikaans_Menu.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-gold text-primary rounded-full hover:bg-gold/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <FileDown className="w-5 h-5 group-hover:animate-bounce" />
              <span className="font-medium text-lg">Afrikaans Spyskaart</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Categories;
