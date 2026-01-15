import { ArrowLeft, MapPin, Heart, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import newsBlankets from "@/assets/news-blankets.jpg";
import newsBag from "@/assets/news-bag.jpg";
import newsTeam from "@/assets/news-team.jpg";
import newsArt from "@/assets/news-art.jpg";

const News = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block bg-gold/20 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
              Gemeenskapsnuus
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-cream mb-6">
              Dade van <span className="italic">Liefde</span>
            </h1>
            <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto">
              Wat as 'n droom begin het om ander warm te hou, het nou 'n landswye beweging van hoop geword.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <div className="bg-primary/5 p-6 md:p-10 rounded-3xl mb-8">
                <p className="text-primary text-lg md:text-xl leading-relaxed mb-6">
                  Gemeenskapslede help om handgebreide komberse vir hierdie projek te skep, 
                  wat ons saam met ons Uitvoerende Burgemeester, Antoinette Steyn, onderneem.
                </p>
                <p className="text-primary text-lg md:text-xl leading-relaxed">
                  Ná my RSG-uitsending oor hekel en brei, het ek iets besonders ervaar: 
                  die ongelooflike belangstelling, stories en ondersteuning van elke hoek van Suid-Afrika. 
                  Dit is bevestiging dat ons harte nog warm vir mekaar klop.
                </p>
              </div>
            </motion.div>

            {/* Image Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 md:mb-16"
            >
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src={newsBlankets} alt="Kleurvolle komberse" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src={newsBag} alt="ANNABeleef sak" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src={newsTeam} alt="Span met komberse" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src={newsArt} alt="Kuns by ANNABeleef" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </motion.div>

            {/* Special Moment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🧶</span>
                <div className="flex items-center gap-2 text-primary/60">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">24 Junie 2025</span>
                </div>
              </div>
              <div className="bg-gold/10 border-l-4 border-gold p-6 md:p-8 rounded-r-2xl">
                <p className="text-primary text-lg md:text-xl leading-relaxed mb-4">
                  <strong>Innovasie vir Blindes</strong> het 14 "liefdevol gehekelede komberse" aan my oorhandig — 
                  'n hoendervleis-oomblik wat in 'n spesiale video vasgevang is.
                </p>
                <p className="text-primary/80">
                  Ek kon nie anders as om dankie te sê met 'n lekkerny nie: cappuccino's verpak deur visueel 
                  gestremdes en 12 balle Charity-wol om hulle hande weer besig te kry.
                </p>
              </div>
            </motion.div>

            {/* Beleef Handbag Story */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-16"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">👜</span>
                <h2 className="font-serif text-2xl md:text-3xl text-primary">
                  'Beleef' – 'n Handgemaakte Meesterstuk met 'n Storie!
                </h2>
              </div>
              
              <div className="bg-gold/10 p-6 md:p-10 rounded-3xl mb-8">
                <p className="text-primary text-lg leading-relaxed mb-6">
                  By ANNABeleef glo ons in stories — stories van deursettingsvermoë, kreatiwiteit en samewerking. 
                  Hierdie storie is een van 'n spesiale vennootskap tussen ANNABeleef en die Instituut vir Blindes, 
                  waar talent en innovasie bymekaarkom om iets werklik uniek te skep: 'n handsak wat meer is as 
                  net 'n mode-item — dit is 'n simbool van hoop en moontlikheid.
                </p>
                
                <div className="bg-cream/50 p-6 rounded-2xl mb-6">
                  <p className="text-primary text-lg leading-relaxed mb-4">
                    <strong>Jaco</strong> (Inwoner: Instituut vir Blindes) is 'n buitengewone kunstenaar met 'n diepgewortelde 
                    passie vir handwerk. Hy is doof, visueel gestremd, en het geen formele taal nie, maar hy kommunikeer 
                    op 'n ander manier — deur sy hande.
                  </p>
                  <p className="text-primary/80 leading-relaxed">
                    Met merkwaardige sensitiwiteit hekel hy stroke van verskillende kleure en teksture — 'n kunsvorm wat 
                    al vir generasies in sy familie beoefen word. Sy ma, tannie en suster was almal passievolle 
                    hekelkunstenaars. Vandag leef daardie nalatenskap voort deur Jaco se vakmanskap, waar hy 'n storie 
                    van vasberadenheid en kreatiwiteit met elke steek weef.
                  </p>
                </div>
                
                <p className="text-primary text-lg leading-relaxed">
                  Hierdie gehekelede stroke word noukeurig en vaardig omskep in luukse handsakke, afgewerk met 
                  egte leer — deel van ANNABeleef se 'Beleef' klerelreeks. Elke handsak is uniek en weerspieël 'n 
                  mengsel van tradisie en innovasie, wat bewys dat kuns geen beperkings ken nie.
                </p>
              </div>
              
              {/* Why should you own this handbag */}
              <div className="bg-primary p-6 md:p-8 rounded-2xl text-cream mb-8">
                <h3 className="font-serif text-xl md:text-2xl mb-6 text-center">
                  Hoekom moet jy hierdie handsak besit?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <span className="text-gold">✔️</span>
                    <div>
                      <strong>Uniek en handgemaak</strong>
                      <p className="text-cream/80 text-sm">Geen twee handsakke is dieselfde nie</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold">✔️</span>
                    <div>
                      <strong>'n Produk met impak</strong>
                      <p className="text-cream/80 text-sm">Jou aankoop help om vaardighede te ontwikkel en lewens te verander</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold">✔️</span>
                    <div>
                      <strong>Luuksheid met 'n doel</strong>
                      <p className="text-cream/80 text-sm">Afgewerk met egte leer</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold">✔️</span>
                    <div>
                      <strong>'n Storie om te vertel</strong>
                      <p className="text-cream/80 text-sm">Hierdie handsak is nie net mode nie; dit is 'n beweging</p>
                    </div>
                  </div>
                </div>
                <p className="text-center mt-6 text-gold font-medium">
                  Hierdie spesiale handsakke is beskikbaar by ANNABeleef. Maak seker jy kry joune — mooi, stylvol en doelgerig!
                </p>
              </div>
              
              <p className="text-primary/80 text-center italic">
                Wanneer jy een van hierdie eksklusiewe handsakke koop, koop jy nie net 'n pragtige, handgemaakte 
                produk nie — jy ondersteun 'n projek wat inklusiwiteit, selfwaarde en ekonomiese bemagtiging 
                vir mense met gestremdhede bevorder.
              </p>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary p-8 md:p-12 rounded-3xl text-center mb-12 md:mb-16"
            >
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-3xl">🤲</span>
                <h2 className="font-serif text-2xl md:text-3xl text-cream">
                  Ek het jou hulp nodig, asseblief
                </h2>
              </div>
              <p className="text-cream/90 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
                Bring al jou ongebruikte of ekstra wol — selfs daardie balle wat al lank lê en 
                wag vir 'n doel — na ANNA Beleef. Jy sal nooit weet hoe ver 'n draad van liefde kan strek nie.
              </p>
              
              <div className="bg-cream/10 backdrop-blur-sm p-6 rounded-2xl inline-block">
                <div className="flex items-center justify-center gap-2 text-gold mb-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold text-lg">Aflaaipunt</span>
                </div>
                <p className="text-cream text-lg">ANNA Beleef, Distilleryweg 2, Worcester</p>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-gold">
                <span className="text-2xl">🧶</span>
                <p className="font-medium italic">Elke draad wol maak 'n verskil.</p>
              </div>
            </motion.div>

            {/* Closing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-primary text-lg mb-4">
                Dankie dat jy deel is van iets wat werklik saak maak.
              </p>
              <p className="text-primary font-serif text-xl mb-6 italic">
                Met liefde,<br />
                <span className="text-2xl">ANNA</span>
              </p>
              <div className="flex items-center justify-center gap-4 text-gold font-medium">
                <span>BELEEF</span>
                <Heart className="w-4 h-4 fill-gold" />
                <span>INSPIREER</span>
                <Heart className="w-4 h-4 fill-gold" />
                <span>LEEF</span>
              </div>
            </motion.div>

            {/* Back Link */}
            <div className="mt-16 text-center">
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 text-primary hover:text-gold transition-colors font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Terug na Tuisblad
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
