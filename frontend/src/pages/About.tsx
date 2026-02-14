import { Navbar } from "@/sections/Navbar";
import { AboutHero } from "@/sections/AboutHero";
import { AboutIntro } from "@/sections/AboutIntro";
import { AboutMarquee } from "@/sections/AboutMarquee";
import { AboutServices } from "@/sections/AboutServices";
import { UpcomingEvents } from "@/sections/UpcomingEvents";
import { Countdown } from "@/sections/Countdown";
import { Speakers } from "@/sections/Speakers";
import { AboutTestimonials } from "@/sections/AboutTestimonials";
import { AboutBlogSection } from "@/sections/AboutBlogSection";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AboutHero />
      <AboutIntro />
      <AboutMarquee />
      <AboutServices />
      <UpcomingEvents />
      <Countdown />
      <Speakers />
      <AboutTestimonials />
      <AboutBlogSection />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default About;
