export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  title: string;
  event: string;
  eventSlug: string;
  date: string;
  featured?: boolean;
}

export const galleryEvents = [
  { slug: 'all', name: 'All Events' },
  { slug: 'international-corporate-meetings', name: 'International Corporate Meetings' },
  { slug: 'tech-innovation-summit', name: 'Tech Innovation Summit' },
  { slug: 'global-business-forum', name: 'Global Business Forum' },
  { slug: 'digital-marketing-expo', name: 'Digital Marketing Expo' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    src: '/src/assets/event-audience.jpg',
    title: 'Conference Audience',
    event: 'International Corporate Meetings',
    eventSlug: 'international-corporate-meetings',
    date: '2024-03-15',
    featured: true,
  },
  {
    id: '2',
    type: 'image',
    src: '/src/assets/hero-speaker.jpg',
    title: 'Keynote Speaker',
    event: 'Tech Innovation Summit',
    eventSlug: 'tech-innovation-summit',
    date: '2024-03-10',
    featured: true,
  },
  {
    id: '3',
    type: 'video',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: '/src/assets/video-section.jpg',
    title: 'Event Highlights 2024',
    event: 'International Corporate Meetings',
    eventSlug: 'international-corporate-meetings',
    date: '2024-03-15',
    featured: true,
  },
  {
    id: '4',
    type: 'image',
    src: '/src/assets/featured-event.jpg',
    title: 'Networking Session',
    event: 'Global Business Forum',
    eventSlug: 'global-business-forum',
    date: '2024-02-28',
  },
  {
    id: '5',
    type: 'image',
    src: '/src/assets/event-1.jpg',
    title: 'Panel Discussion',
    event: 'Tech Innovation Summit',
    eventSlug: 'tech-innovation-summit',
    date: '2024-03-10',
  },
  {
    id: '6',
    type: 'image',
    src: '/src/assets/event-2.jpg',
    title: 'Workshop Session',
    event: 'Digital Marketing Expo',
    eventSlug: 'digital-marketing-expo',
    date: '2024-02-20',
  },
  {
    id: '7',
    type: 'image',
    src: '/src/assets/event-3.jpg',
    title: 'Award Ceremony',
    event: 'Global Business Forum',
    eventSlug: 'global-business-forum',
    date: '2024-02-28',
  },
  {
    id: '8',
    type: 'video',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: '/src/assets/about-hero-speaker.jpg',
    title: 'Behind The Scenes',
    event: 'Tech Innovation Summit',
    eventSlug: 'tech-innovation-summit',
    date: '2024-03-10',
  },
  {
    id: '9',
    type: 'image',
    src: '/src/assets/speaker-1.jpg',
    title: 'Speaker Portrait',
    event: 'International Corporate Meetings',
    eventSlug: 'international-corporate-meetings',
    date: '2024-03-15',
  },
  {
    id: '10',
    type: 'image',
    src: '/src/assets/speaker-2.jpg',
    title: 'Guest Speaker',
    event: 'Digital Marketing Expo',
    eventSlug: 'digital-marketing-expo',
    date: '2024-02-20',
  },
  {
    id: '11',
    type: 'image',
    src: '/src/assets/speaker-3.jpg',
    title: 'Industry Expert',
    event: 'Global Business Forum',
    eventSlug: 'global-business-forum',
    date: '2024-02-28',
  },
  {
    id: '12',
    type: 'image',
    src: '/src/assets/speaker-4.jpg',
    title: 'Tech Leader',
    event: 'Tech Innovation Summit',
    eventSlug: 'tech-innovation-summit',
    date: '2024-03-10',
  },
  {
    id: '13',
    type: 'image',
    src: '/src/assets/about-speaker.jpg',
    title: 'Main Stage',
    event: 'International Corporate Meetings',
    eventSlug: 'international-corporate-meetings',
    date: '2024-03-15',
  },
  {
    id: '14',
    type: 'image',
    src: '/src/assets/testimonial-image.jpg',
    title: 'Attendee Testimonial',
    event: 'Digital Marketing Expo',
    eventSlug: 'digital-marketing-expo',
    date: '2024-02-20',
  },
  {
    id: '15',
    type: 'image',
    src: '/src/assets/service-speaker.jpg',
    title: 'VIP Session',
    event: 'Global Business Forum',
    eventSlug: 'global-business-forum',
    date: '2024-02-28',
  },
  {
    id: '16',
    type: 'image',
    src: '/src/assets/service-logistics.jpg',
    title: 'Event Setup',
    event: 'Tech Innovation Summit',
    eventSlug: 'tech-innovation-summit',
    date: '2024-03-10',
  },
];

export const getFilteredGallery = (eventSlug: string): GalleryItem[] => {
  if (eventSlug === 'all') return galleryItems;
  return galleryItems.filter(item => item.eventSlug === eventSlug);
};

export const getFeaturedItems = (): GalleryItem[] => {
  return galleryItems.filter(item => item.featured);
};

export const getRecentItems = (count: number = 6): GalleryItem[] => {
  return [...galleryItems]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};
