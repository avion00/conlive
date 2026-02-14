import speakerBrenton from "@/assets/speaker-brenton.jpg";
import speakerSuzan from "@/assets/speaker-suzan.jpg";
import speakerRobert from "@/assets/speaker-robert.jpg";
import speakerMarylou from "@/assets/speaker-marylou.jpg";
import speakerRamon from "@/assets/speaker-ramon.jpg";
import speakerMichael from "@/assets/speaker-michael.jpg";
import speakerMary from "@/assets/speaker-mary.jpg";

export interface Speaker {
  id: string;
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  experience: string;
  skills: { name: string; percentage: number }[];
  socials: { platform: string; url: string }[];
}

export const speakers: Speaker[] = [
  {
    id: "1",
    slug: "brenton-riley",
    name: "Brenton Riley",
    role: "Director",
    image: speakerBrenton,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut veli.",
    experience: "Business tailored design, management & support services Business free text available in the market but The majority time you put aside to in our office. Lorem ipsum dolor sit amet, consectetur of to ipsum dolor business agency elit, sed do eiusmod tempor majority have this best we are service solution in in some we form, by injected humour solution toil & pain can procure him some great pleasure 1 synopsis for high level overviews. Iterative corporate solution being able to do what...",
    skills: [
      { name: "Live Sessions", percentage: 62 },
      { name: "Venture Capitalists", percentage: 84 },
      { name: "Live Support", percentage: 76 }
    ],
    socials: [
      { platform: "facebook", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "google", url: "#" },
      { platform: "linkedin", url: "#" },
      { platform: "instagram", url: "#" }
    ]
  },
  {
    id: "2",
    slug: "suzan-robinson",
    name: "Suzan Robinson",
    role: "Manager",
    image: speakerSuzan,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    experience: "Business tailored design, management & support services Business free text available in the market but The majority time you put aside to in our office.",
    skills: [
      { name: "Live Sessions", percentage: 78 },
      { name: "Venture Capitalists", percentage: 92 },
      { name: "Live Support", percentage: 85 }
    ],
    socials: [
      { platform: "facebook", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "linkedin", url: "#" }
    ]
  },
  {
    id: "3",
    slug: "robert-reyes",
    name: "Robert Reyes",
    role: "Founder",
    image: speakerRobert,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    experience: "Business tailored design, management & support services Business free text available in the market.",
    skills: [
      { name: "Live Sessions", percentage: 88 },
      { name: "Venture Capitalists", percentage: 75 },
      { name: "Live Support", percentage: 90 }
    ],
    socials: [
      { platform: "facebook", url: "#" },
      { platform: "linkedin", url: "#" }
    ]
  },
  {
    id: "4",
    slug: "marylou-grant",
    name: "Marylou Grant",
    role: "Product Manager",
    image: speakerMarylou,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet.",
    experience: "Business tailored design, management & support services Business free text available.",
    skills: [
      { name: "Live Sessions", percentage: 70 },
      { name: "Venture Capitalists", percentage: 82 },
      { name: "Live Support", percentage: 68 }
    ],
    socials: [
      { platform: "twitter", url: "#" },
      { platform: "linkedin", url: "#" },
      { platform: "instagram", url: "#" }
    ]
  },
  {
    id: "5",
    slug: "ramon-knight",
    name: "Ramon Knight",
    role: "Founder",
    image: speakerRamon,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet.",
    experience: "Business tailored design, management & support services.",
    skills: [
      { name: "Live Sessions", percentage: 85 },
      { name: "Venture Capitalists", percentage: 90 },
      { name: "Live Support", percentage: 72 }
    ],
    socials: [
      { platform: "facebook", url: "#" },
      { platform: "twitter", url: "#" }
    ]
  },
  {
    id: "6",
    slug: "michael-wilson",
    name: "Michael Wilson",
    role: "Speaker",
    image: speakerMichael,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet.",
    experience: "Business tailored design, management & support services.",
    skills: [
      { name: "Live Sessions", percentage: 75 },
      { name: "Venture Capitalists", percentage: 88 },
      { name: "Live Support", percentage: 80 }
    ],
    socials: [
      { platform: "linkedin", url: "#" },
      { platform: "instagram", url: "#" }
    ]
  },
  {
    id: "7",
    slug: "mary-banister",
    name: "Mary Banister",
    role: "Speaker",
    image: speakerMary,
    bio: "Lorem Ipsum is simply dummy text of turpis sit Lorem ipsum dolor sit amet.",
    experience: "Business tailored design, management & support services.",
    skills: [
      { name: "Live Sessions", percentage: 92 },
      { name: "Venture Capitalists", percentage: 78 },
      { name: "Live Support", percentage: 85 }
    ],
    socials: [
      { platform: "facebook", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "linkedin", url: "#" }
    ]
  }
];

export const getSpeakerBySlug = (slug: string): Speaker | undefined => {
  return speakers.find((speaker) => speaker.slug === slug);
};

export const getOtherSpeakers = (currentSlug: string, limit: number = 4): Speaker[] => {
  return speakers.filter((speaker) => speaker.slug !== currentSlug).slice(0, limit);
};
