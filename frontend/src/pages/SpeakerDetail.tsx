import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Mic2, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/speaker-2.jpg";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { getSpeakerBySlug, getOtherSpeakers } from "@/data/speakers";

const SpeakerDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const speaker = slug ? getSpeakerBySlug(slug) : undefined;
  const otherSpeakers = slug ? getOtherSpeakers(slug, 4) : [];

  if (!speaker) {
    return <Navigate to="/speakers" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Speakers Details"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "SPEAKERS DETAILS PAGE", href: `/speakers/${slug}` }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Speaker Detail Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Speaker Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden"
            >
              <img
                src={speaker.image}
                alt={speaker.name}
                className="w-full h-auto object-cover"
              />
            </motion.div>

            {/* Speaker Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <span className="text-muted-foreground text-sm">About :</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">{speaker.name}</h2>
                <p className="text-muted-foreground">{speaker.role}</p>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                {speaker.bio}
              </p>

              {/* Skills */}
              <div className="space-y-4">
                <span className="text-foreground font-semibold">Skill :</span>
                {speaker.skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground text-sm">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-foreground text-sm">{skill.percentage}%</span>
                      </div>
                    </div>
                    <Progress value={skill.percentage} className="h-2" />
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <span className="text-foreground font-semibold">Follow Us :</span>
                <div className="flex items-center gap-2">
                  {speaker.socials.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                        social.platform === "google" 
                          ? "bg-primary border-primary text-dark-foreground" 
                          : "border-border hover:bg-primary hover:border-primary hover:text-dark-foreground"
                      }`}
                    >
                      {social.platform === "facebook" && <Facebook className="w-4 h-4" />}
                      {social.platform === "twitter" && <Twitter className="w-4 h-4" />}
                      {social.platform === "google" && <span className="text-sm font-bold">G</span>}
                      {social.platform === "linkedin" && <Linkedin className="w-4 h-4" />}
                      {social.platform === "instagram" && <Instagram className="w-4 h-4" />}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Personal Experience */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-xl font-bold text-foreground mb-4">Personal Experience:</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {speaker.experience} <span className="text-primary">The majority time you put aside to in our office.</span>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We can tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to ipsum dolor business agency elit, sed do eiusmod.
            </p>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-border my-12" />

          {/* Other Speakers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 mb-4">
                <Mic2 className="w-3 h-3 mr-1" />
                OUR SPEAKERS TEAM
                <Mic2 className="w-3 h-3 ml-1" />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Meet The Conference Speakers
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherSpeakers.map((otherSpeaker, index) => (
                <motion.div
                  key={otherSpeaker.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/speakers/${otherSpeaker.slug}`}>
                    <div className="relative overflow-hidden rounded-xl mb-4">
                      <img
                        src={otherSpeaker.image}
                        alt={otherSpeaker.name}
                        className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-b-[40px] border-b-primary" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {otherSpeaker.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">{otherSpeaker.role}</p>
                      </div>
                      <div className="w-10 h-10 bg-dark rounded-lg flex items-center justify-center">
                        <Mic2 className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default SpeakerDetail;
