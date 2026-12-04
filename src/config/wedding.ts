/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONLY FILE YOU NEED TO EDIT.
 *  Every name, date, venue, photo and song on the site comes from here.
 * ─────────────────────────────────────────────────────────────
 */

export type EventTheme = "mehendi" | "haldi" | "sangeet" | "wedding";

export interface WeddingEvent {
  id: string;
  theme: EventTheme;
  name: string;
  tagline: string;
  /** Shown exactly as written, e.g. "Wednesday, 10 February 2027" */
  date: string;
  time: string;
  venue: string;
  address: string;
  /** Optional dress-code / note line */
  note?: string;
}

export interface StoryChapter {
  chapter: string;
  title: string;
  date: string;
  text: string;
  /** Put your photo in /public/images and change the path. Any jpg/png/webp/svg works. */
  image: string;
  alt: string;
}

export interface WeddingConfig {
  bride: { name: string; parents: string };
  groom: { name: string; parents: string };
  weddingDateTime: string;
  weddingDateLabel: string;
  invocation: string;
  shloka: string[];
  copy: {
    heroTagline: string; storyHeading: string; countdownHeading: string; rsvpHeading: string;
    finaleQuote: string; finaleNote: string; footer: string;
  };
  events: WeddingEvent[];
  story: StoryChapter[];
  venue: {
    name: string; address: string; timings: string; image: string;
    mapQuery: string; lat: number | null; lng: number | null;
  };
  music: { src: string; volume: number };
  rsvp: { enabled: boolean; maxGuests: number; deadline: string };
  seo: { title: string; description: string };
}

export const wedding: WeddingConfig = {
  bride: {
    name: "Muskan",
    parents: "Smt. Arpana Dubey & Shri D.S. Dubey",
  },
  groom: {
    name: "Mohak",
    parents: "Smt. Mintoo Devi Singh & Shri Ram Awadh Singh",
  },

  /** Ceremony start, with timezone. Drives the countdown. */
  weddingDateTime: "2027-02-12T19:30:00+05:30",
  /** Pretty date shown in the UI */
  weddingDateLabel: "Friday, 12 February 2027",

  invocation: "॥ श्री गणेशाय नमः ॥",
  shloka: [
    "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥",
    "॥ निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  ],

  copy: {
    heroTagline: "Two hearts, one beautiful journey.",
    storyHeading: "Every beautiful story has a beginning...",
    countdownHeading: "The countdown to forever begins...",
    rsvpHeading: "We would be delighted to have you with us.",
    finaleQuote: "Two souls, one destiny, a lifetime of togetherness.",
    finaleNote: "Your presence will make our celebration even more special.",
    footer: "Made with love.",
  },

  events: [
    {
      id: "mehendi",
      theme: "mehendi",
      name: "Mehendi",
      tagline: "A celebration of colors, laughter and beautiful traditions.",
      date: "Wednesday, 10 February 2027",
      time: "11:00 AM onwards",
      venue: "The Garden Courtyard",
      address: "Shubh Vivah Palace, 12 Raj Path, Lucknow, Uttar Pradesh",
      note: "Dress code: shades of green",
    },
    {
      id: "haldi",
      theme: "haldi",
      name: "Haldi",
      tagline: "A little sunshine, a lot of happiness.",
      date: "Thursday, 11 February 2027",
      time: "10:00 AM onwards",
      venue: "The Sun Terrace",
      address: "Shubh Vivah Palace, 12 Raj Path, Lucknow, Uttar Pradesh",
      note: "Dress code: yellow & white",
    },
    {
      id: "sangeet",
      theme: "sangeet",
      name: "Sangeet",
      tagline: "An evening filled with music, dance and unforgettable memories.",
      date: "Thursday, 11 February 2027",
      time: "7:00 PM onwards",
      venue: "The Durbar Hall",
      address: "Shubh Vivah Palace, 12 Raj Path, Lucknow, Uttar Pradesh",
      note: "Dress code: Indo-western glam",
    },
    {
      id: "wedding",
      theme: "wedding",
      name: "Wedding Ceremony",
      tagline: "The beginning of forever.",
      date: "Friday, 12 February 2027",
      time: "Baraat 7:30 PM · Pheras 10:00 PM",
      venue: "The Royal Mandap Lawns",
      address: "Shubh Vivah Palace, 12 Raj Path, Lucknow, Uttar Pradesh",
      note: "Dinner will be served from 8:30 PM",
    },
  ],

  story: [
    {
      chapter: "Chapter I",
      title: "The Beginning",
      date: "Where it all started",
      text: "Two families, two cities, and a quiet hope that the right person was somewhere out there, waiting.",
      image: "/images/story-1.svg",
      alt: "Muskan and Mohak — the beginning",
    },
    {
      chapter: "Chapter II",
      title: "The First Meeting",
      date: "The day we met",
      text: "A nervous hello, a shy smile, and a conversation that refused to end. Somewhere in between, we just knew.",
      image: "/images/story-2.svg",
      alt: "Muskan and Mohak — first meeting",
    },
    {
      chapter: "Chapter III",
      title: "Beautiful Memories",
      date: "Moments we treasure",
      text: "Late-night calls, long drives, little surprises and a hundred inside jokes — every memory became a promise.",
      image: "/images/story-3.svg",
      alt: "Muskan and Mohak — memories",
    },
    {
      chapter: "Chapter IV",
      title: "Forever, Decided",
      date: "The Roka",
      text: "With our families beside us and blessings all around, we chose each other — today, tomorrow and always.",
      image: "/images/story-4.svg",
      alt: "Muskan and Mohak — the decision",
    },
    {
      chapter: "Chapter V",
      title: "The Wedding",
      date: "12 · 02 · 2027",
      text: "And now, around the sacred fire, seven steps and seven vows — the beginning of our forever.",
      image: "/images/story-5.svg",
      alt: "Muskan and Mohak — the wedding",
    },
  ],

  venue: {
    name: "Shubh Vivah Palace",
    address: "12 Raj Path, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
    timings: "Ceremonies from 10 February · Wedding on 12 February, 7:30 PM",
    /** Optional photo. Leave "" to show the illustrated palace. */
    image: "",
    /** Used for the embedded map and the Get Directions button */
    mapQuery: "Gomti Nagar, Lucknow, Uttar Pradesh",
    /** Optional exact coordinates — if set, they take priority over mapQuery */
    lat: null,
    lng: null,
  },

  music: {
    /** Add your own licensed track at /public/audio/wedding.mp3 (or change the path). Leave "" to hide the toggle. */
    src: "/audio/wedding.mp3",
    volume: 0.55,
  },

  rsvp: {
    enabled: true,
    maxGuests: 10,
    /** Shown under the RSVP heading */
    deadline: "Kindly respond by 25 January 2027",
  },

  seo: {
    title: "Muskan & Mohak · Wedding Invitation",
    description:
      "With the blessings of our elders, we joyfully invite you to celebrate the wedding of Muskan & Mohak — 12 February 2027.",
  },
};

export const mapsEmbedUrl = () => {
  const { lat, lng, mapQuery } = wedding.venue;
  const q = lat !== null && lng !== null ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
};

export const mapsDirectionsUrl = () => {
  const { lat, lng, mapQuery } = wedding.venue;
  const q = lat !== null && lng !== null ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
};
