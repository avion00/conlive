import { Navbar } from "@/sections/Navbar";
import { ServiceHero } from "@/sections/ServiceHero";
import { ServicesGrid } from "@/sections/ServicesGrid";
import { ServiceNewsletter } from "@/sections/ServiceNewsletter";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <ServiceHero 
        title="Service Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "SERVICE PAGE", href: "/services" }
        ]}
      />
      
      <ServicesGrid />
      
      <ServiceNewsletter />
      
      <Footer />
      
      <ChatWidget />
    </div>
  );
};

export default Services;
