import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/speaker-1.jpg";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { getProjectBySlug } from "@/data/projects";
import eventAudienceImage from "@/assets/event-audience.jpg";

const stats = [
  { value: "67M+", label: "RESEARCH PROJECTS PRESENTATIONS" },
  { value: "85k+", label: "OUR JOURNALIST PROGRAMS", italic: true },
  { value: "23k+", label: "SUCCESS THIS PROJECT" },
  { value: "93k+", label: "RESEARCH PROJECTS PRESENTATIONS", italic: true }
];

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Projects Details"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "PROJECTS DETAILS PAGE", href: `/projects/${slug}` }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Project Detail Content */}
      <section className="py-20 bg-background">
        <div className="section-container">
          {/* Main Image with Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-12"
          >
            <div className="rounded-xl overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Info Card Overlay */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-primary rounded-xl p-6 w-[90%] max-w-2xl">
              <div className="grid grid-cols-2 gap-4 text-dark-foreground">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Clients:</span>
                    <span className="font-semibold">{project.client}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Category:</span>
                    <span className="font-semibold">{project.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Date:</span>
                    <span className="font-semibold">{project.date}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Costs:</span>
                    <span className="font-semibold">{project.costs}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Quality:</span>
                    <span className="font-semibold">{project.quality}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Result:</span>
                    <span className="font-semibold">{project.result}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 space-y-8"
          >
            <h2 className="text-2xl font-bold text-foreground">Projects Details:</h2>
            <p className="text-muted-foreground leading-relaxed">
              {project.description}
            </p>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Home tailored design, management & support services business business agency elit, sed do eiusmod tempor majority have in some we form by injected humour solution.
                </p>

                {/* Highlights Box */}
                <div className="bg-secondary/30 rounded-xl border border-border p-6 space-y-3">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  {project.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        index === 1 ? "bg-primary" : "bg-muted"
                      }`}>
                        {index === 1 ? (
                          <ArrowRight className="w-3 h-3 text-dark-foreground" />
                        ) : (
                          <Globe className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                      <span className={`text-sm ${index === 1 ? "text-primary font-medium" : "text-foreground"}`}>
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>

                <Button className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group">
                  LEARN MORE
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Secondary Image */}
              <div className="rounded-xl overflow-hidden">
                <img
                  src={eventAudienceImage}
                  alt="Project showcase"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Property tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to ipsum dolor business agency elit, sed do eiusmod tempor majority have this best we are service solution in in some we form, by injected humour solution toil & pain can procure him some great pleasure 1 synopsis for high level overviews. Iterative corporate solution being able to do what...
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-t border-border">
        <div className="section-container">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-1 bg-primary rounded-full" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className={`text-4xl md:text-5xl font-bold text-foreground mb-2 ${stat.italic ? "italic" : ""}`}>
                  {stat.value}
                </h3>
                <div className="w-16 h-px bg-primary mx-auto mb-2" />
                <p className="text-muted-foreground text-xs uppercase tracking-wider">
                  {stat.label}
                </p>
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

export default ProjectDetail;
