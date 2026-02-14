import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import speaker1 from "@/assets/speaker-1.jpg";
import speaker2 from "@/assets/speaker-2.jpg";
import speaker3 from "@/assets/speaker-3.jpg";
import speaker4 from "@/assets/speaker-4.jpg";

const speakers = [
  {
    id: 1,
    name: "Michael Anderson",
    role: "CEO & Founder",
    company: "TechVentures Inc.",
    image: speaker1,
    socials: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    role: "Chief Strategy Officer",
    company: "Global Innovations",
    image: speaker2,
    socials: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: 3,
    name: "David Chen",
    role: "Tech Entrepreneur",
    company: "StartUp Labs",
    image: speaker3,
    socials: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: 4,
    name: "Emily Roberts",
    role: "Marketing Director",
    company: "Brand Masters",
    image: speaker4,
    socials: { facebook: "#", twitter: "#", linkedin: "#" },
  },
];

const SpeakerCard = ({ speaker, index }: { speaker: typeof speakers[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group"
  >
    <div className="relative overflow-hidden rounded-2xl bg-card shadow-card">
      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={speaker.image}
          alt={speaker.name}
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Social Icons */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <a href={speaker.socials.facebook} className="w-10 h-10 bg-dark-foreground/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Facebook className="w-4 h-4 text-dark-foreground" />
          </a>
          <a href={speaker.socials.twitter} className="w-10 h-10 bg-dark-foreground/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Twitter className="w-4 h-4 text-dark-foreground" />
          </a>
          <a href={speaker.socials.linkedin} className="w-10 h-10 bg-dark-foreground/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Linkedin className="w-4 h-4 text-dark-foreground" />
          </a>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-foreground mb-1">{speaker.name}</h3>
        <p className="text-primary font-medium text-sm">{speaker.role}</p>
        <p className="text-muted-foreground text-sm">{speaker.company}</p>
      </div>
    </div>
  </motion.div>
);

export const Speakers = () => {
  return (
    <section className="py-20 bg-background" id="speakers">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
            Our Speakers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meet The Conference Speakers
          </h2>
          <p className="text-muted-foreground">
            Learn from industry leaders and visionaries who are shaping the future of business
          </p>
        </motion.div>

        {/* Speakers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <SpeakerCard key={speaker.id} speaker={speaker} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button className="bg-primary hover:bg-event-red-light text-dark-foreground font-semibold px-8">
            View All Speakers
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
