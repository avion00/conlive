import blogImage1 from "@/assets/blog-1.jpg";
import blogImage2 from "@/assets/blog-2.jpg";
import blogImage3 from "@/assets/blog-3.jpg";
import speakerRobert from "@/assets/speaker-robert.jpg";
import speakerMary from "@/assets/speaker-mary.jpg";

export interface BlogComment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  author: string;
  authorAvatar: string;
  date: string;
  day: string;
  month: string;
  comments: number;
  tags: string[];
  comments_list: BlogComment[];
}

export const categories = [
  { name: "Business Solution", count: 8 },
  { name: "Dating & Relationship", count: 22, active: true },
  { name: "Consulting Business", count: 2 },
  { name: "Strategy Business", count: 23 },
  { name: "Travel Business", count: 27 },
  { name: "Stress Management", count: 22 }
];

export const tags = ["Design", "Service", "Top", "Help", "New", "Best", "Brutie", "Sonds"];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "explore-trending-stories-conference-business",
    title: "Explore Trending Stories News Of Conference Business Meeting This Speakers News And Blog",
    excerpt: "Business tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business agency elit, sed do eiusmod tempor majority have this best...",
    content: [
      "Business tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office. Lorem ipsum dolor sit amet, consectetur of to lorem ipsum dolor business agency elit, sed do eiusmod tempor majority have this best we are in some we form, by injected humour solution toil & pain can procure him some great pleasure solution being able to do what...",
      "There are many variations of passages of Lorem Ipsum available, but majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum. There are many variations of passages of Lorem Ipsum available, but majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable."
    ],
    image: blogImage1,
    category: "CONFERENCE",
    author: "Admin Lorit",
    authorAvatar: speakerRobert,
    date: "02 Sep 2024",
    day: "01",
    month: "DEC",
    comments: 3,
    tags: ["HOUSE", "LIFE", "BUSINESS", "DAMAGE"],
    comments_list: [
      {
        id: "1",
        author: "John Womble",
        avatar: speakerRobert,
        date: "November 16, 2018 at 4:31 am",
        content: "Lorem ipsum is simply free textdolor sit amet, consectetur notted adipisicing elit sed iamend Lorem ipsum dolor sit amet, conse ctetul adips icing. etiam many variations tempor inddunt."
      },
      {
        id: "2",
        author: "Hannah Morgan",
        avatar: speakerMary,
        date: "November 16, 2018 at 4:31 am",
        content: "Lorem ipsum is simply free textdolor sit amet, consectetur notted adipisicing elit sed iamend Lorem ipsum dolor sit amet, conse ctetul adips icing."
      }
    ]
  },
  {
    id: "2",
    slug: "stay-informed-blog-industry",
    title: "Stay Informed With From Blog And Industry",
    excerpt: "Business tailored design, management & support services Business free text available in the market...",
    content: [
      "Business tailored design, management & support services Business free text available in the market but the majority time you put aside to be in our office."
    ],
    image: blogImage2,
    category: "MARKETING",
    author: "Admin",
    authorAvatar: speakerRobert,
    date: "15 Nov 2024",
    day: "02",
    month: "DEC",
    comments: 3,
    tags: ["BUSINESS", "MARKETING"],
    comments_list: []
  },
  {
    id: "3",
    slug: "logistics-venue-blog-management",
    title: "Logistics Venue And Blog Of Management",
    excerpt: "Business tailored design, management & support services Business free text available...",
    content: [
      "Business tailored design, management & support services Business free text available in the market."
    ],
    image: blogImage3,
    category: "CONFERENCE",
    author: "Admin",
    authorAvatar: speakerMary,
    date: "20 Dec 2024",
    day: "12",
    month: "DEC",
    comments: 3,
    tags: ["LOGISTICS", "VENUE"],
    comments_list: []
  },
  {
    id: "4",
    slug: "explore-trending-stories-news-blog",
    title: "Explore Trending Stories News And Blog",
    excerpt: "Business tailored design, management & support services...",
    content: ["Business tailored design, management & support services."],
    image: blogImage1,
    category: "BUSINESS",
    author: "Admin",
    authorAvatar: speakerRobert,
    date: "25 Dec 2024",
    day: "12",
    month: "DEC",
    comments: 3,
    tags: ["NEWS", "BLOG"],
    comments_list: []
  },
  {
    id: "5",
    slug: "cybersecurity-measures-conference",
    title: "Cybersecurity Measures For Conference Events",
    excerpt: "Business tailored design, management & support services Business free text...",
    content: ["Business tailored design, management & support services Business free text."],
    image: blogImage2,
    category: "TECHNOLOGY",
    author: "Admin",
    authorAvatar: speakerMary,
    date: "28 Dec 2024",
    day: "12",
    month: "DEC",
    comments: 5,
    tags: ["SECURITY", "TECH"],
    comments_list: []
  }
];

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug);
};

export const getRecentPosts = (currentSlug?: string, limit: number = 3): BlogPost[] => {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, limit);
};
