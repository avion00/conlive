import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DateBubble } from "@/components/DateBubble";
import { TimelineEventCard } from "@/components/TimelineEventCard";
import { TimelineSpeaker } from "@/components/TimelineSpeaker";
import { events } from "@/data/events";

export const EventTimeline = () => {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="section-container">
        {/* Header Row */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Title and CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              <Calendar className="w-3 h-3 mr-1" />
              OUR EVENT SCHEDULE
            </Badge>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Upcoming Post-Event Forum
            </h2>

            <p className="text-muted-foreground max-w-md">
              Digital conference is a company that helps brands and this services about businesses grow providing services related quality agency for this only on advertising, creative agencies
            </p>

            <Button className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group">
              VIEW ALL EVENT
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Right - Date Bubbles */}
          <div className="relative h-64 hidden lg:block">
            {/* Dark bubble - top right */}
            <div className="absolute top-0 right-0">
              <DateBubble date="04th May" day="Monday" variant="dark" size="lg" />
            </div>
            
            {/* Light bubble - center left */}
            <div className="absolute top-16 left-8">
              <DateBubble date="13th June" day="Sunday" variant="light" size="md" />
            </div>
            
            {/* Primary bubble - bottom right */}
            <div className="absolute top-32 right-16">
              <DateBubble date="05th June" day="Friday" variant="primary" size="md" />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border transform -translate-x-1/2 hidden lg:block" />

          {/* Events */}
          <div className="space-y-12 lg:space-y-0">
            {events.map((event, index) => (
              <div key={event.id} className="relative lg:py-8">
                {/* Timeline Node */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:block">
                  <div className="w-4 h-4 bg-dark rounded-full border-4 border-background" />
                </div>

                {/* Event Card Container */}
                <div className={`lg:grid lg:grid-cols-2 lg:gap-8 ${
                  event.position === "left" ? "" : ""
                }`}>
                  {/* Left Side */}
                  <div className={`${event.position === "left" ? "lg:pr-12" : "lg:order-2 lg:pl-12"}`}>
                    {event.position === "left" && (
                      <TimelineEventCard event={event} index={index} />
                    )}
                    {event.position === "right" && (
                      <div className="flex justify-end items-center h-full">
                        <TimelineSpeaker 
                          speaker={events[index > 0 ? index - 1 : 0].speaker} 
                          position="left" 
                          index={index}
                        />
                      </div>
                    )}
                  </div>

                  {/* Right Side */}
                  <div className={`${event.position === "right" ? "lg:pl-12" : "lg:order-2 lg:pr-12"}`}>
                    {event.position === "right" && (
                      <TimelineEventCard event={event} index={index} />
                    )}
                    {event.position === "left" && (
                      <div className="flex justify-start items-center h-full hidden lg:flex">
                        <TimelineSpeaker 
                          speaker={event.speaker} 
                          position="right" 
                          index={index}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
