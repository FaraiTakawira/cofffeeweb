import ScrollReveal from "./ScrollReveal";
import featuredBagLeft from "@/assets/featured-bag-left.png";
import featuredBagCentre from "@/assets/featured-bag-centre.png";
import featuredBagBack from "@/assets/featured-bag-back.png";

const products = [
  {
    name: "Hoop",
    image: featuredBagLeft,
  },
  {
    name: "ANNAbeleef",
    image: featuredBagCentre,
  },
  {
    name: "Klassiek",
    image: featuredBagBack,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-2 md:mb-4 italic">
            Gewild by Plaaslik
          </h2>
          <p className="text-center text-muted-foreground mb-10 md:mb-16 max-w-lg mx-auto text-sm md:text-base">
            Plaaslike gunstelinge wat almal liefhet — handuitgesoek en altyd vars.
          </p>
        </ScrollReveal>
        
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <ScrollReveal key={product.name} delay={index * 0.1}>
              <div className="group cursor-pointer flex flex-col items-center">
                <div className="relative mb-3 md:mb-4 overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 md:h-64 lg:h-80 object-contain drop-shadow-lg"
                  />
                </div>
                <h3 className="font-serif text-base md:text-xl text-primary text-center">{product.name}</h3>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
