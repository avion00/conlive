import { Presentation, Building, Users, Mic2, DollarSign, Target, BarChart3, Briefcase, Megaphone } from "lucide-react";

export interface ServiceCategory {
  slug: string;
  label: string;
  icon: typeof Presentation;
}

export interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: typeof Presentation;
  variant: "light" | "dark";
  benefits: string[];
  features: string[];
  paragraphs: string[];
}

export const serviceCategories: ServiceCategory[] = [
  { slug: "personal-finance", label: "Personal Of Finance", icon: DollarSign },
  { slug: "strategic-planning", label: "Strategic Planning", icon: Target },
  { slug: "market-analysis", label: "Market Of Analysis", icon: BarChart3 },
  { slug: "business-planning", label: "Business Planning", icon: Briefcase },
  { slug: "digital-marketing", label: "Digital Marketing", icon: Megaphone },
];

export const services: Service[] = [
  {
    id: "1",
    slug: "event-planning-strategy",
    number: "01",
    title: "Event Planning & Strategy",
    shortDescription: "We provide a complete of professional conference and event management services designed to ensure.",
    fullDescription: "Our comprehensive event planning and strategy service covers every aspect of your conference or corporate event. From initial concept development to final execution, our experienced team ensures your event achieves its objectives while delivering an exceptional experience for all attendees.",
    icon: Presentation,
    variant: "light",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Dedicated event project manager",
      "Comprehensive planning documentation",
      "Vendor coordination and management",
      "Real-time progress tracking dashboard"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "2",
    slug: "city-venue-management",
    number: "02",
    title: "Best City Venue Management",
    shortDescription: "We provide a complete of professional conference and event management services designed to ensure.",
    fullDescription: "Finding and managing the perfect venue is crucial to your event's success. Our venue management service provides access to an extensive network of premium venues across major cities, ensuring you find the ideal location that matches your event requirements and budget.",
    icon: Building,
    variant: "dark",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Curated venue recommendations",
      "Virtual venue tours available",
      "Capacity and layout planning",
      "AV and technical setup coordination"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "3",
    slug: "networking-corporate",
    number: "03",
    title: "Networking Corporate People",
    shortDescription: "We provide a complete of professional conference and event management services designed to ensure.",
    fullDescription: "Meaningful connections are at the heart of successful conferences. Our networking services are designed to facilitate valuable business relationships through structured networking sessions, matchmaking technology, and engaging interactive formats that maximize attendee engagement.",
    icon: Users,
    variant: "light",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Dedicated networking app integration",
      "Speed networking sessions",
      "VIP networking lounges",
      "Industry-specific roundtables"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "4",
    slug: "speaker-agenda-management",
    number: "04",
    title: "Speaker & Agenda Management",
    shortDescription: "We provide a complete of professional conference and event management services designed to ensure.",
    fullDescription: "A compelling speaker lineup and well-structured agenda are essential for an impactful conference. Our speaker and agenda management service handles everything from speaker sourcing and briefing to session scheduling and presentation coordination, ensuring a seamless program delivery.",
    icon: Mic2,
    variant: "dark",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Speaker database and sourcing",
      "Session timing and coordination",
      "Speaker green room management",
      "Backup speaker arrangements"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "5",
    slug: "personal-finance",
    number: "05",
    title: "Personal Of Finance",
    shortDescription: "We provide comprehensive financial planning services for conference attendees and organizers.",
    fullDescription: "Our personal finance services help conference attendees and organizers manage their financial planning and budgeting needs effectively.",
    icon: DollarSign,
    variant: "light",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Budget planning tools",
      "Financial consultation",
      "Investment guidance",
      "Expense tracking"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "6",
    slug: "strategic-planning",
    number: "06",
    title: "Strategic Planning",
    shortDescription: "We provide strategic planning services to help your conference achieve maximum impact.",
    fullDescription: "Our strategic planning services ensure your conference delivers maximum value and achieves all organizational objectives.",
    icon: Target,
    variant: "dark",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Goal setting workshops",
      "Strategic roadmap creation",
      "Performance metrics",
      "Implementation support"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "7",
    slug: "market-analysis",
    number: "07",
    title: "Market Of Analysis",
    shortDescription: "We provide comprehensive market analysis to position your conference for success.",
    fullDescription: "Our market analysis services help you understand your target audience and competitive landscape.",
    icon: BarChart3,
    variant: "light",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Competitor analysis",
      "Audience research",
      "Market trends reports",
      "Positioning strategy"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "8",
    slug: "business-planning",
    number: "08",
    title: "Business Planning",
    shortDescription: "We provide business planning services to ensure conference success and ROI.",
    fullDescription: "Our business planning services help you develop comprehensive strategies for conference success.",
    icon: Briefcase,
    variant: "dark",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Business model development",
      "Revenue strategies",
      "Partnership planning",
      "Growth roadmaps"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  },
  {
    id: "9",
    slug: "digital-marketing",
    number: "09",
    title: "Digital Marketing",
    shortDescription: "We provide digital marketing services to maximize your conference reach and attendance.",
    fullDescription: "Our digital marketing services help you reach your target audience and drive conference registrations.",
    icon: Megaphone,
    variant: "light",
    benefits: [
      "Experienced & Skilled Team Support Solution",
      "Strategy Consultants Work Closely Business",
      "Experienced & Skilled Team Support Solution"
    ],
    features: [
      "Social media campaigns",
      "Email marketing",
      "Content strategy",
      "Paid advertising"
    ],
    paragraphs: [
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
      "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing.",
      "The process often begins with an initial consultation where the business agency meets with the client to discuss their goals, challenges, and requirements initial consultation where the best service solution."
    ]
  }
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};

export const getRelatedServices = (currentSlug: string): Service[] => {
  return services.filter((service) => service.slug !== currentSlug).slice(0, 3);
};

export const getServiceCategoryBySlug = (slug: string): ServiceCategory | undefined => {
  return serviceCategories.find((category) => category.slug === slug);
};
