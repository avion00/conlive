import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";

const events = [
  {
    id: 1,
    date: { day: "25", month: "Jan" },
    title: "Digital Leadership Summit 2026",
    description: "Explore the future of digital transformation with industry pioneers and tech innovators.",
    location: "New York Convention Center",
    image: event1,
    category: "upcoming",
  },
  {
    id: 2,
    date: { day: "28", month: "Jan" },
    title: "Business Innovation Conference",
    description: "Discover breakthrough strategies and innovative approaches to business growth.",
    location: "Los Angeles, California",
    image: event2,
    category: "upcoming",
  },
  {
    id: 3,
    date: { day: "02", month: "Feb" },
    title: "Global Entrepreneurship Forum",
    description: "Connect with successful entrepreneurs and learn from their journeys to success.",
    location: "Chicago Business Hub",
    image: event3,
    category: "featured",
  },
];

const EventCard = ({ event, index }: { event: typeof events[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="flex gap-6 p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 group"
  >
    {/* Date Badge */}
    <div className="flex-shrink-0 w-20 h-24 bg-primary rounded-xl flex flex-col items-center justify-center text-dark-foreground">
      <span className="text-3xl font-bold">{event.date.day}</span>
      <span className="text-sm uppercase">{event.date.month}</span>
    </div>

    {/* Image */}
    <div className="flex-shrink-0 w-40 h-24 rounded-xl overflow-hidden hidden sm:block">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
    </div>

    {/* Content */}
    <div className="flex-1 space-y-2">
      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
        {event.title}
      </h3>
      <p className="text-muted-foreground text-sm line-clamp-2">
        {event.description}
      </p>
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <MapPin className="w-4 h-4 text-primary" />
        <span>{event.location}</span>
      </div>
    </div>

    {/* CTA */}
    <div className="flex-shrink-0 flex items-center">
      <Button className="bg-primary hover:bg-event-red-light text-dark-foreground">
        Join Event
        <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
  </motion.div>
);

export const UpcomingEvents = () => {
  return (
    <section className="py-20 bg-background" id="events">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Explore Events
            </span>
            <h2 className="text-4xl font-bold text-foreground mt-2">
              Upcoming Post-Event Forum
            </h2>
          </div>
          
          <Tabs defaultValue="all" className="w-auto">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">All Events</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="featured">Featured</TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Events List */}
        <div className="space-y-6">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-dark-foreground">
            View All Events
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
