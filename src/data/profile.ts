// ─── PROFILE DATA FOR THE PROFILE/FEED UI ──────────────────────────
// Ported from the standalone single-page design. Download/CTA clicks are
// wired to the existing InstallModal flow (see src/pages/Index.tsx), so the
// raw URLs here are kept only for reference.

export const DOWNLOAD_URL = 'https://files.catbox.moe/h1rmud.apk';
export const DOWNLOAD_CTA = 'Download ₹2.00 First Month';

export const PREVIEW_SECONDS = 7;
export const INITIAL_VISIBLE_POSTS = 3;

export type SocialIcon = 'instagram' | 'twitter' | 'youtube' | 'globe';

export interface Social {
  label: string;
  url: string;
  icon: SocialIcon;
}

export interface Post {
  id: string;
  name: string;
  image: string;
  video?: string;
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  time: string;
  locked: boolean;
  unlockPrice: string;
}

export interface PaidCardData {
  id: string;
  video?: string;
  image?: string;
  price: string;
  title: string;
  description: string;
  cta: string;
  url: string;
}

export interface Profile {
  name: string;
  username: string;
  avatar: string;
  cover: string;
  socials: Social[];
  posts: Post[];
  paidCards: PaidCardData[];
  subscription: { promo: string; cta: string; url: string };
}

export const profile: Profile = {
  name: 'Sexy Video Call Service',
  username: '@alexrivera',
  avatar: 'https://pure-chats.b-cdn.net/pure/avatar-new.jpg',
  cover: 'https://pure-chats.b-cdn.net/pure/cover.jpeg',
  socials: [
    { label: 'Instagram', url: '#', icon: 'instagram' },
    { label: 'Twitter', url: '#', icon: 'twitter' },
    { label: 'YouTube', url: '#', icon: 'youtube' },
    { label: 'Website', url: '#', icon: 'globe' },
  ],
  posts: [
    { id: 'p1', name: 'Sakshi', image: 'https://pure-chats.b-cdn.net/pure/model1.jpg', video: 'https://pure-chats.b-cdn.net/pure/vid_3.mp4', caption: 'Surprise content just for you 🥵 watch the preview ✨🔥', likes: 2415, comments: 84, shares: 32, time: '12h', locked: false, unlockPrice: '₹399' },
    { id: 'v2', name: 'Pooja', image: 'https://pure-chats.b-cdn.net/pure/model-photo-2.jpeg', video: 'https://pure-chats.b-cdn.net/pure/vid_4.mp4', caption: 'This little tease is just the start 😉🔥 unlock for the full show 🥵', likes: 2698, comments: 118, shares: 47, time: '3h', locked: false, unlockPrice: '₹399' },
    { id: 'v1', name: 'Ravina', image: 'https://pure-chats.b-cdn.net/pure/model-photo-1.jpeg', video: 'https://pure-chats.b-cdn.net/pure/vid_6.mp4', caption: 'Just dropped something special for you 🥵 watch the preview ✨🔥', likes: 3127, comments: 142, shares: 58, time: '1h', locked: false, unlockPrice: '₹399' },
    { id: 'ph1', name: 'Sneha', image: 'https://pure-chats.b-cdn.net/pure/model-photo-1.jpeg', caption: 'Feeling extra cute today 😘💖', likes: 4210, comments: 167, shares: 63, time: '4h', locked: false, unlockPrice: '₹399' },
    { id: 'ph2', name: 'Riya', image: 'https://pure-chats.b-cdn.net/pure/model-photo-2.jpeg', caption: 'Only my VIPs get to see the rest 🤫 unlock now 🥰', likes: 3580, comments: 134, shares: 52, time: '6h', locked: false, unlockPrice: '₹399' },
    { id: 'ph3', name: 'Madhuri', image: 'https://pure-chats.b-cdn.net/pure/model-photo-3.jpeg', video: 'https://pure-chats.b-cdn.net/pure/vid_5.mp4', caption: "You're not ready for this one 😏🔥", likes: 3925, comments: 151, shares: 71, time: '9h', locked: false, unlockPrice: '₹399' },
    { id: 'p2', name: 'Laxmi', image: 'https://pure-chats.b-cdn.net/pure/model2.jpg', caption: 'Feeling cute today 😘💖', likes: 5320, comments: 211, shares: 76, time: '14h', locked: false, unlockPrice: '₹399' },
    { id: 'p3', name: 'Manpreet', image: 'https://pure-chats.b-cdn.net/pure/model3.jpg', caption: 'This one is only for my VIPs 🤫 unlock now 🥰', likes: 1890, comments: 56, shares: 21, time: '8h', locked: true, unlockPrice: '₹399' },
    { id: 'p4', name: 'Sakshi', image: 'https://pure-chats.b-cdn.net/pure/model4.jpg', caption: 'Good vibes only 🔥', likes: 3102, comments: 129, shares: 48, time: '1d', locked: false, unlockPrice: '₹399' },
    { id: 'p5', name: 'Pooja', image: 'https://pure-chats.b-cdn.net/pure/model5.jpg', caption: "You're not ready for this one 😍 unlock to find out 😏", likes: 2740, comments: 97, shares: 39, time: '1d', locked: true, unlockPrice: '₹399' },
    { id: 'p6', name: 'Ravina', image: 'https://pure-chats.b-cdn.net/pure/model6.jpg', caption: "Smile, it's the weekend 😊", likes: 4488, comments: 173, shares: 91, time: '2d', locked: false, unlockPrice: '₹399' },
  ],
  paidCards: [
    { id: 'c1', video: 'https://pure-chats.b-cdn.net/pure/vid_1.mp4', price: '₹ 299', title: 'Exclusive content enquire', description: 'Custom Exclusive content enquire 🥵', cta: DOWNLOAD_CTA, url: DOWNLOAD_URL },
    { id: 'c2', video: 'https://pure-chats.b-cdn.net/pure/vid_2.mp4', price: '₹ 249', title: '1:1 Sex Chat with our super model 😍', description: "Let's connect on dm 🤤", cta: DOWNLOAD_CTA, url: DOWNLOAD_URL },
  ],
  subscription: {
    promo: '🔥 Instagram was just a sneak peek... The real deal is only on Bingeme! Ready to see? 😉🔥',
    cta: DOWNLOAD_CTA,
    url: DOWNLOAD_URL,
  },
};
