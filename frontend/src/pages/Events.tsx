import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/event.png";
import { EventTimeline } from "@/sections/EventTimeline";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";

const Events = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Event Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "EVENT PAGE", href: "/events" }
        ]}
        speakerImage={speakerImage}
      />
      
      <EventTimeline />
      
      
      <Footer />
      
      <ChatWidget />
    </div>
  );
};

export default Events;
