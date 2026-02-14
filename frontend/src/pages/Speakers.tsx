import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Mic2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { speakers } from "@/data/speakers";
import speakerHeroImage from "@/assets/singer.png";

const Speakers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Speakers Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "SPEAKERS PAGE", href: "/speakers" }
        ]}
        speakerImage={speakerHeroImage}
      />
      
      {/* Speakers Grid Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 mb-4">
              <Mic2 className="w-3 h-3 mr-1" />
              OUR SPEAKERS TEAM
              <Mic2 className="w-3 h-3 ml-1" />
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Meet The Conference Speakers
            </h2>
          </motion.div>

          {/* Speakers Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((speaker, index) => (
              <motion.div
                key={speaker.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/speakers/${speaker.slug}`}>
                  {/* Image Container */}
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Social Icons Overlay */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {speaker.socials.slice(0, 4).map((social, idx) => (
                        <a
                          key={idx}
                          href={social.url}
                          onClick={(e) => e.stopPropagation()}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            idx === 0 ? "bg-primary text-dark-foreground" : "bg-primary text-dark-foreground"
                          }`}
                        >
                          {social.platform === "facebook" && <Facebook className="w-4 h-4" />}
                          {social.platform === "twitter" && <Twitter className="w-4 h-4" />}
                          {social.platform === "linkedin" && <Linkedin className="w-4 h-4" />}
                          {social.platform === "instagram" && <Instagram className="w-4 h-4" />}
                        </a>
                      ))}
                    </div>

                    {/* Red triangle accent */}
                    <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-b-[40px] border-b-primary" />
                  </div>

                  {/* Speaker Info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {speaker.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">{speaker.role}</p>
                    </div>
                    <div className="w-10 h-10 bg-dark rounded-lg flex items-center justify-center">
                      <Mic2 className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Speakers;
