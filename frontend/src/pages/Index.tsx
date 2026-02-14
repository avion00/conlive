import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { FeaturedEvent } from "@/sections/FeaturedEvent";
import { Marquee } from "@/sections/Marquee";
import { Services } from "@/sections/Services";
import { UpcomingEvents } from "@/sections/UpcomingEvents";
import { VideoSection } from "@/sections/VideoSection";
import { Speakers } from "@/sections/Speakers";
import { Countdown } from "@/sections/Countdown";
import { Testimonials } from "@/sections/Testimonials";
import { ValueProps } from "@/sections/ValueProps";
import { BlogSection } from "@/sections/BlogSection";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedEvent />
      <Marquee />
      <Services />
      <UpcomingEvents />
      <VideoSection />
      <Speakers />
      <Countdown />
      <Testimonials />
      <ValueProps />
      <BlogSection />
      <Footer />
      <ChatWidget />
    </main>
  );
};

export default Index;
