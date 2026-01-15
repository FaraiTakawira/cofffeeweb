import { Coffee, Heart, MapPin, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import cafeInteriorImg from "@/assets/cafe-interior.jpg";

const features = [
  {
    icon: Coffee,
    title: "Goeie Koffie,",
    subtitle: "Lekker Slukke",
  },
  {
    icon: Heart,
    title: "Geloof &",
    subtitle: "Volharding",
  },
  {
    icon: MapPin,
    title: "Ou Tronk,",
    subtitle: "Worcester",
  },
  {
    icon: Sparkles,
    title: "Gemeenskap",
    subtitle: "Eerste",
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Main Story Section */}
        <div className="max-w-6xl mx-auto mb-12 md:mb-20">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-2 md:mb-4 italic">
              My Reis na
            </h2>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-10 md:mb-16">
              ANNABeleef
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <ScrollReveal>
              <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={cafeInteriorImg} 
                  alt="ANNABeleef Coffee Shop at Old Prison, Worcester" 
                  className="w-full h-64 md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-4 md:space-y-6">
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  ANNABeleef is gebore uit 'n persoonlike reis van geloof, volharding en genade. Na meer as 30 jaar in administratiewe en finansiële posisies, en lewensveranderende uitdagings, het ek die moed gevind om my droom te volg.
                </p>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  Vandag is ANNABeleef 'n unieke koffiewinkel in die Ou Tronk, Worcester – 'n plek waar mense, stories en gemeenskap eerste kom.
                </p>
                <div className="pt-2 md:pt-4">
                  <span className="font-serif text-xl md:text-2xl text-gold italic">— Annalize</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Full Story Section */}
        <div className="max-w-4xl mx-auto mb-12 md:mb-20">
          <ScrollReveal>
            <div className="bg-cream/30 rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-16">
              <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary mb-6 md:mb-8 text-center">
                My Volle Storie
              </h3>
              
              <div className="space-y-6 md:space-y-8">
                <div>
                  <h4 className="font-serif text-xl md:text-2xl text-primary mb-3 md:mb-4 italic">
                    Waar dit alles begin het
                  </h4>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Ek het vir meer as 30 jaar in administratiewe en finansiële posisies by skole gewerk. Dit was veilige werk en bekende roetines, maar diep binne my was daar altyd 'n verlange na iets meer betekenisvol.
                  </p>
                </div>

                <div className="w-16 md:w-24 h-px bg-gold mx-auto"></div>

                <div>
                  <h4 className="font-serif text-xl md:text-2xl text-primary mb-3 md:mb-4 italic">
                    Die lewe wat jou laat stilstaan en nadink
                  </h4>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    In 2020 het alles verander. Ek het drie keer COVID gehad, my man was ernstig siek en in die hospitaal, en ek leef al sedert die ouderdom van 33 met lupus. Hierdie tyd het my geleer hoe broos die lewe is – en hoe kosbaar elke enkele dag werklik is.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Features Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="text-center p-4 md:p-6 bg-cream/20 rounded-xl md:rounded-2xl hover:bg-cream/40 transition-colors duration-300">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-gold rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-sm md:text-lg text-primary">
                    {feature.title}
                  </h3>
                  <h3 className="font-serif text-sm md:text-lg text-primary">
                    {feature.subtitle}
                  </h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
