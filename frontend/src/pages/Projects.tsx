import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/speaker-ramon.jpg";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { projects } from "@/data/projects";

// Additional gallery images using existing assets
import eventImage1 from "@/assets/service-detail-main.jpg";
import eventImage2 from "@/assets/event-audience.jpg";
import eventImage3 from "@/assets/video-section.jpg";
import eventImage4 from "@/assets/featured-event.jpg";
import eventImage5 from "@/assets/event-1.jpg";
import eventImage6 from "@/assets/event-2.jpg";

const galleryImages = [
  { id: 1, image: eventImage1, size: "tall" },
  { id: 2, image: eventImage2, size: "normal", hasOverlay: true },
  { id: 3, image: eventImage3, size: "wide" },
  { id: 4, image: eventImage4, size: "normal" },
  { id: 5, image: eventImage5, size: "normal" },
  { id: 6, image: eventImage6, size: "wide" },
  { id: 7, image: eventImage1, size: "normal" },
  { id: 8, image: eventImage2, size: "tall" },
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Projects Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "PROJECTS PAGE", href: "/projects" }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Gallery Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* First column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <Link to={`/projects/${projects[0]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage1}
                    alt="Gallery"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <Link to={`/projects/${projects[1]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage5}
                    alt="Gallery"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            </motion.div>

            {/* Second column - Featured card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <div className="bg-primary/10 border-2 border-dashed border-primary rounded-xl p-6 h-full flex flex-col items-center justify-center text-center">
                <Badge className="bg-primary/20 text-primary border-primary/30 mb-4">
                  <Camera className="w-3 h-3 mr-1" />
                  EVENT GALLERY
                  <Camera className="w-3 h-3 ml-1" />
                </Badge>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Memories Highlights & Snapshots
                </h3>
                <div className="mt-4 border-2 border-foreground rounded px-4 py-2">
                  <span className="text-sm text-muted-foreground">FEB</span>
                  <p className="text-2xl font-bold text-foreground">2025</p>
                </div>
              </div>
            </motion.div>

            {/* Third column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <Link to={`/projects/${projects[2]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage3}
                    alt="Gallery"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <Link to={`/projects/${projects[3]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage4}
                    alt="Gallery"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            </motion.div>

            {/* Fourth column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <Link to={`/projects/${projects[0]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage2}
                    alt="Gallery"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <Link to={`/projects/${projects[1]?.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={eventImage6}
                    alt="Gallery"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-4 gap-4 mt-4">
            {[eventImage5, eventImage6, eventImage1, eventImage4].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
              >
                <Link to={`/projects/${projects[index % projects.length]?.slug}`} className="block group">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={img}
                      alt="Gallery"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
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

export default Projects;
