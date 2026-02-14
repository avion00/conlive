import eventImage1 from "@/assets/service-detail-main.jpg";
import eventImage2 from "@/assets/event-audience.jpg";
import eventImage3 from "@/assets/video-section.jpg";
import eventImage4 from "@/assets/featured-event.jpg";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  client: string;
  date: string;
  costs: string;
  quality: string;
  result: string;
  description: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "conference-summit-2025",
    title: "Conference Summit 2025",
    category: "Conference",
    image: eventImage1,
    client: "Sharon Ratley",
    date: "05/Nov/2025",
    costs: "$700",
    quality: "Standard",
    result: "Successful",
    description: "Property tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to ipsum dolor business agency elit, sed do eiusmod tempor majority have this best we are service solution in in some we form, by injected humour solution toil & pain can procure him some great pleasure 1 synopsis for high level overviews. Iterative corporate solution being able to do what...",
    highlights: ["CLIMATE ACTION SUMMIT 2026", "RESEARCH OF PRESENTATIONS", "BUSINESS BEYOND BORDERS"]
  },
  {
    id: "2",
    slug: "business-networking-event",
    title: "Business Networking Event",
    category: "Networking",
    image: eventImage2,
    client: "John Smith",
    date: "15/Dec/2025",
    costs: "$1200",
    quality: "Premium",
    result: "Successful",
    description: "A comprehensive networking event designed to connect business professionals.",
    highlights: ["GLOBAL NETWORKING", "VIP ACCESS", "EXCLUSIVE WORKSHOPS"]
  },
  {
    id: "3",
    slug: "tech-innovation-expo",
    title: "Tech Innovation Expo",
    category: "Exhibition",
    image: eventImage3,
    client: "Tech Corp",
    date: "20/Jan/2026",
    costs: "$2500",
    quality: "Premium",
    result: "Ongoing",
    description: "Showcasing the latest innovations in technology and digital solutions.",
    highlights: ["TECH SHOWCASE", "STARTUP PITCHES", "INVESTOR MEETINGS"]
  },
  {
    id: "4",
    slug: "corporate-awards-gala",
    title: "Corporate Awards Gala",
    category: "Awards",
    image: eventImage4,
    client: "Elite Events",
    date: "10/Feb/2026",
    costs: "$3000",
    quality: "Luxury",
    result: "Planned",
    description: "An elegant evening celebrating excellence in corporate achievements.",
    highlights: ["BLACK TIE EVENT", "AWARD CEREMONY", "GALA DINNER"]
  }
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};
