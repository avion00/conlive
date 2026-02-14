import { motion } from "framer-motion";
import { ArrowRight, Truck, Mic2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import serviceLogistics from "@/assets/service-logistics.jpg";
import serviceSpeaker from "@/assets/service-speaker.jpg";
import serviceMarketing from "@/assets/service-marketing.jpg";

const services = [
  {
    icon: Truck,
    title: "Event Logistics & Management",
    description: "Comprehensive event planning and logistics coordination to ensure seamless execution of conferences and corporate gatherings.",
    image: serviceLogistics,
    color: "bg-blue-500",
  },
  {
    icon: Mic2,
    title: "Speaker Coordination",
    description: "Professional speaker booking and management services connecting you with industry leaders and thought-provoking keynote presenters.",
    image: serviceSpeaker,
    color: "bg-primary",
  },
  {
    icon: TrendingUp,
    title: "Marketing Solutions",
    description: "Strategic marketing and promotional services to maximize event visibility, engagement, and attendee participation.",
    image: serviceMarketing,
    color: "bg-emerald-500",
  },
];

export const AboutServices = () => {
  return (
    <section className="py-20 bg-secondary/30" id="services">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            ★ Conlive Service Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Excellence Conference Remarkable Service This Solution
          </h2>
          <p className="text-muted-foreground">
            Discover our comprehensive range of conference services designed to 
            deliver exceptional experiences and meaningful connections.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-0 shadow-card hover:shadow-card-hover transition-all duration-300 group overflow-hidden h-full hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Icon overlay */}
                  <div className={`absolute bottom-4 left-4 w-14 h-14 ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <service.icon className="w-7 h-7 text-dark-foreground" />
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {service.description}
                  </p>
                  
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-primary hover:text-event-red-light hover:bg-transparent group/btn"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
