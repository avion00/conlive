import speakerRobert from "@/assets/speaker-robert.jpg";
import speakerRamon from "@/assets/speaker-ramon.jpg";
import speakerMichael from "@/assets/speaker-michael.jpg";
import speakerMary from "@/assets/speaker-mary.jpg";

export interface EventSpeaker {
  name: string;
  role: string;
  avatar: string;
}

export interface EventSession {
  time: string;
  title: string;
  speaker: EventSpeaker;
  location: string;
  isHighlighted?: boolean;
}

export interface EventInfo {
  category: string;
  day: string;
  time: string;
  phone: string;
  email: string;
  location: string;
  venue: string;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  dateLabel: string;
  dayLabel: string;
  time: string;
  location: string;
  shortDescription: string;
  longDescription: string;
  speaker: EventSpeaker;
  position: "left" | "right";
  info: EventInfo;
  sessions: EventSession[];
  opportunities: string[];
}

export interface DateBubble {
  date: string;
  day: string;
  variant: "dark" | "light" | "primary";
  size: "lg" | "md" | "sm";
  position: { top: string; left: string };
}

export const dateBubbles: DateBubble[] = [
  {
    date: "04th May",
    day: "Monday",
    variant: "dark",
    size: "lg",
    position: { top: "0", left: "50%" }
  },
  {
    date: "13th June",
    day: "Sunday",
    variant: "light",
    size: "md",
    position: { top: "30%", left: "20%" }
  },
  {
    date: "05th June",
    day: "Friday",
    variant: "primary",
    size: "md",
    position: { top: "50%", left: "60%" }
  }
];

const defaultSessions: EventSession[] = [
  {
    time: "9:00 AM - 4:00 PM",
    title: "Global Innovation Of Conference",
    speaker: { name: "Michael Wilson", role: "Speaker", avatar: speakerMichael },
    location: "HUSBAND, LONDON"
  },
  {
    time: "7:00 AM - 3:00 PM",
    title: "International Corporate Conventions",
    speaker: { name: "Ramon Knight", role: "Speaker", avatar: speakerRamon },
    location: "LIVERPOOL, UK",
    isHighlighted: true
  },
  {
    time: "9:00 AM - 4:00 PM",
    title: "Sustainable Growth Of Conference",
    speaker: { name: "Robert Reyes", role: "Speaker", avatar: speakerRobert },
    location: "SYDNEY, AUSTRALIA"
  },
  {
    time: "10:00 AM - 6:00 PM",
    title: "Education & Research Conference",
    speaker: { name: "Mary Banister", role: "Speaker", avatar: speakerMary },
    location: "MOSCOW, RUSSIA"
  }
];

const defaultOpportunities = [
  "Climate Action Business Summit 2026",
  "Research Of Presentations Solution",
  "Business Beyond Borders Solution"
];

export const events: Event[] = [
  {
    id: "1",
    slug: "international-corporate-meetings",
    title: "International Corporate This Meetings And Conventions Solution",
    dateLabel: "04th May",
    dayLabel: "Monday",
    time: "9:00AM",
    location: "MOSCOW, RUSSIA",
    shortDescription: "London conference revenue city solution this events company business innovative and enhancing.",
    longDescription: "Conference tailored design, management & support services Business free text available in the market lasting relationships with our clients based on trust and mutual success. Whether you're a startup looking to establish your brand, a growing company seeking to scale operations solution being able to do what but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business planing solution this best business agency elit, sed do eiusmod tempor majority have this best we are solution toil & pain can procure him some great.",
    speaker: {
      name: "Robert Reyes",
      role: "Speaker",
      avatar: speakerRobert
    },
    position: "left",
    info: {
      category: "Marketing",
      day: "19, August, 2025",
      time: "8:00 Pm - 09:00 Pm",
      phone: "+99 (999 222 44)",
      email: "conlive@gmalie.com",
      location: "Liverpool 2/05, Uk",
      venue: "Grand Westminster"
    },
    sessions: defaultSessions,
    opportunities: defaultOpportunities
  },
  {
    id: "2",
    slug: "large-corporate-conferences",
    title: "Large Corporate Conferences, Government Or International Events.",
    dateLabel: "13th June",
    dayLabel: "Sunday",
    time: "9:00AM",
    location: "SYDNEY, AUSTRALIA",
    shortDescription: "London conference revenue city solution this events company business innovative and enhancing.",
    longDescription: "Experience the premier corporate conference bringing together government officials and international business leaders. This event showcases the latest innovations in corporate governance and international business relations. Network with industry pioneers and gain insights that will transform your organization.",
    speaker: {
      name: "Ramon Knight",
      role: "Speaker",
      avatar: speakerRamon
    },
    position: "right",
    info: {
      category: "Business",
      day: "13, June, 2025",
      time: "9:00 Am - 05:00 Pm",
      phone: "+99 (999 222 44)",
      email: "conlive@gmalie.com",
      location: "Sydney, Australia",
      venue: "Convention Center"
    },
    sessions: defaultSessions,
    opportunities: defaultOpportunities
  },
  {
    id: "3",
    slug: "corporate-meetings-award-ceremonies",
    title: "Corporate Meetings, Award Ceremonies And Dinners In London City.",
    dateLabel: "05th June",
    dayLabel: "Friday",
    time: "9:00AM",
    location: "LIVERPOOL 2/05, UK",
    shortDescription: "London conference revenue city solution this events company business innovative and enhancing.",
    longDescription: "Celebrate excellence at our prestigious corporate award ceremony and gala dinner in the heart of London. This elegant evening combines recognition of outstanding achievements with exceptional networking opportunities. Join distinguished business leaders for an unforgettable evening of celebration and connection.",
    speaker: {
      name: "Robert Reyes",
      role: "Speaker",
      avatar: speakerRobert
    },
    position: "left",
    info: {
      category: "Awards",
      day: "05, June, 2025",
      time: "6:00 Pm - 11:00 Pm",
      phone: "+99 (999 222 44)",
      email: "conlive@gmalie.com",
      location: "Liverpool, UK",
      venue: "Royal Hall"
    },
    sessions: defaultSessions,
    opportunities: defaultOpportunities
  },
  {
    id: "4",
    slug: "exhibitions-summits-conference",
    title: "Exhibitions, Summits Conference, And Large This Trade Events Solution.",
    dateLabel: "08th July",
    dayLabel: "Wednesday",
    time: "9:00AM",
    location: "HUSBAND, LONDON",
    shortDescription: "London conference revenue city solution this events company business innovative and enhancing.",
    longDescription: "Discover the future of trade and exhibitions at our comprehensive summit conference. This large-scale event brings together exhibitors, buyers, and industry experts for an immersive experience. Explore cutting-edge solutions, attend exclusive workshops, and build lasting business partnerships.",
    speaker: {
      name: "Michael Wilson",
      role: "Speaker",
      avatar: speakerMichael
    },
    position: "right",
    info: {
      category: "Exhibition",
      day: "08, July, 2025",
      time: "9:00 Am - 06:00 Pm",
      phone: "+99 (999 222 44)",
      email: "conlive@gmalie.com",
      location: "London, UK",
      venue: "ExCeL London"
    },
    sessions: defaultSessions,
    opportunities: defaultOpportunities
  }
];

export const getEventBySlug = (slug: string): Event | undefined => {
  return events.find((event) => event.slug === slug);
};
