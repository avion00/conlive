import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, MapPin, Calendar, Phone, Mail, Building, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/speaker-robert.jpg";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { Button } from "@/components/ui/button";
import { getEventBySlug, events } from "@/data/events";
import eventMainImage from "@/assets/service-detail-main.jpg";
import eventAudienceImage from "@/assets/event-audience.jpg";

const EventDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;

  if (!event) {
    return <Navigate to="/events" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Event Details"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "EVENT DETAILS PAGE", href: `/events/${slug}` }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Main Event Content */}
      <section className="py-20 bg-background">
        <div className="section-container">
          {/* Top Section - Image and Info Card */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Event Main Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden"
            >
              <img 
                src={eventMainImage}
                alt={event.title}
                className="w-full h-auto object-cover"
              />
            </motion.div>

            {/* Information Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-secondary/30 rounded-xl border border-border p-8"
            >
              <h3 className="text-xl font-bold text-foreground mb-6 border-b border-border pb-4">
                Information:
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Category:</span>
                  <span className="text-foreground">{event.info.category}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Day:</span>
                  <span className="text-primary font-medium">{event.info.day}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Time:</span>
                  <span className="text-primary">{event.info.time}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Phone:</span>
                  <span className="text-foreground">{event.info.phone}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">E-Mail:</span>
                  <span className="text-foreground">{event.info.email}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Location:</span>
                  <span className="text-primary">{event.info.location}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground font-medium">Venue:</span>
                  <span className="text-foreground">{event.info.venue}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Title and Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Conference Digital Marketing This Planning
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {event.longDescription}
            </p>
          </motion.div>

          {/* Networking Solution Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-foreground">
                Networking Solution Opportunities:
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Digital conference is a company that helps brands and this businesses grow providing services related quality agency only on advertising, creative agencies
              </p>

              {/* Opportunity Checklist */}
              <div className="bg-secondary/30 rounded-xl border border-border p-6 space-y-3">
                {event.opportunities.map((opportunity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      index === 1 ? "bg-primary" : "bg-muted"
                    }`}>
                      <Globe className={`w-3 h-3 ${index === 1 ? "text-dark-foreground" : "text-muted-foreground"}`} />
                    </div>
                    <span className={`text-sm ${index === 1 ? "text-primary font-medium" : "text-foreground"}`}>
                      {opportunity}
                    </span>
                  </div>
                ))}
              </div>

              <Button className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group">
                LEARN MORE
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Secondary Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden"
            >
              <img 
                src={eventAudienceImage}
                alt="Event audience"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Additional Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution.
            </p>
          </motion.div>

          {/* Event Speakers Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-foreground mb-8">
              Event Speakers:
            </h3>

            <div className="space-y-4">
              {event.sessions.map((session, index) => (
                <div 
                  key={index}
                  className={`grid grid-cols-1 md:grid-cols-4 gap-4 items-center p-4 rounded-xl transition-all ${
                    session.isHighlighted 
                      ? "bg-primary text-dark-foreground" 
                      : "bg-background border border-border hover:border-primary/30"
                  }`}
                >
                  {/* Time */}
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${session.isHighlighted ? "text-dark-foreground/80" : "text-muted-foreground"}`}>
                      Time:
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock className={`w-4 h-4 ${session.isHighlighted ? "text-dark-foreground" : "text-primary"}`} />
                      <span className={`text-sm font-medium ${session.isHighlighted ? "text-dark-foreground" : "text-foreground"}`}>
                        {session.time}
                      </span>
                    </div>
                  </div>

                  {/* Session Title */}
                  <div>
                    <h4 className={`font-semibold ${session.isHighlighted ? "text-dark-foreground" : "text-foreground"}`}>
                      {session.title}
                    </h4>
                  </div>

                  {/* Speaker */}
                  <div className="flex items-center gap-3">
                    <img 
                      src={session.speaker.avatar}
                      alt={session.speaker.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-background"
                    />
                    <div>
                      <h5 className={`font-medium text-sm ${session.isHighlighted ? "text-dark-foreground" : "text-foreground"}`}>
                        {session.speaker.name}
                      </h5>
                      <p className={`text-xs ${session.isHighlighted ? "text-dark-foreground/70" : "text-muted-foreground"}`}>
                        {session.speaker.role}
                      </p>
                    </div>
                  </div>

                  {/* Location and Arrow */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-sm ${session.isHighlighted ? "text-dark-foreground/80" : "text-muted-foreground"}`}>
                        Location
                      </span>
                      <div className="flex items-center gap-1">
                        <MapPin className={`w-3 h-3 ${session.isHighlighted ? "text-dark-foreground" : "text-primary"}`} />
                        <span className={`text-xs font-medium ${session.isHighlighted ? "text-dark-foreground" : "text-primary"}`}>
                          {session.location}
                        </span>
                      </div>
                    </div>
                    <Button 
                      size="icon"
                      className={`rounded-full w-10 h-10 ${
                        session.isHighlighted 
                          ? "bg-dark-foreground/20 hover:bg-dark-foreground/30 text-dark-foreground" 
                          : "bg-dark hover:bg-dark-secondary text-dark-foreground"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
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

export default EventDetail;