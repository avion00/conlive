import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Users } from "lucide-react";
import { Navbar } from "@/sections/Navbar";
import { ServiceDetailHero } from "@/sections/ServiceDetailHero";
import { ServiceDetailNewsletter } from "@/sections/ServiceDetailNewsletter";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { getServiceBySlug, serviceCategories } from "@/data/services";
import serviceMainImage from "@/assets/service-detail-main.jpg";
import serviceSecondaryImage from "@/assets/service-detail-secondary.jpg";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  // Default to strategic-planning if no service found for sidebar categories
  const activeSlug = service?.slug || slug || "strategic-planning";

  if (!service) {
    // Try to find if it's a category slug
    const categoryMatch = serviceCategories.find(c => c.slug === slug);
    if (!categoryMatch) {
      return <Navigate to="/services" replace />;
    }
  }

  const currentService = service || {
    title: "Conference Strategic This Planning",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <ServiceDetailHero 
        title="Service Details"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "SERVICE DETAILS PAGE", href: `/services/${slug}` }
        ]}
      />
      
      {/* Main Content Section - Two Column */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Main Image */}
              <div className="rounded-xl overflow-hidden">
                <img 
                  src={serviceMainImage}
                  alt="Conference speaker"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Conference Strategic This Planning
              </h2>

              {/* First Paragraph */}
              <p className="text-muted-foreground leading-relaxed text-sm">
                {currentService.paragraphs?.[0] || "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great."}
              </p>

              {/* Benefits List and Secondary Image Row */}
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-6">
                  {/* Bullet Points */}
                  <ul className="space-y-3">
                    {(currentService.benefits || [
                      "Experienced & Skilled Team Support Solution",
                      "Strategy Consultants Work Closely Business",
                      "Experienced & Skilled Team Support Solution"
                    ]).map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Feature Callout Card */}
                  <div className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Network Conference of Software</h4>
                    </div>
                  </div>

                  {/* Small Paragraph */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Conference is a broad category encompassing finance and the application of technology.
                  </p>
                </div>

                {/* Secondary Image */}
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={serviceSecondaryImage}
                    alt="Conference audience"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Additional Paragraphs */}
              <p className="text-muted-foreground leading-relaxed text-sm">
                {currentService.paragraphs?.[1] || "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing."}
              </p>

              <p className="text-muted-foreground leading-relaxed text-sm">
                {currentService.paragraphs?.[2] || "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."}
              </p>
            </motion.div>

            {/* Right Column - Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="bg-secondary/30 rounded-xl p-6 border border-border sticky top-24">
                <h3 className="text-lg font-bold text-foreground mb-6">Service Details:</h3>
                
                <div className="space-y-3">
                  {serviceCategories.map((category) => {
                    const isActive = category.slug === activeSlug;
                    const Icon = category.icon;
                    
                    return (
                      <Link
                        key={category.slug}
                        to={`/services/${category.slug}`}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group ${
                          isActive 
                            ? "bg-primary text-dark-foreground" 
                            : "bg-background hover:bg-primary/10 text-foreground"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive 
                            ? "bg-dark-foreground/20" 
                            : "bg-primary/10"
                        }`}>
                          <ArrowRight className={`w-4 h-4 ${
                            isActive ? "text-dark-foreground" : "text-primary"
                          }`} />
                        </div>
                        <span className="font-medium text-sm">{category.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <ServiceDetailNewsletter />
      
      <Footer />
      
      <ChatWidget />
    </div>
  );
};

export default ServiceDetail;
