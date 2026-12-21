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

export interface FamilyDetails {
  /** Darshanabhilashi — Eager to welcome */
  darshanabhilashiTitle: string;
  darshanabhilashi: string[];
  /** Vineet — Hosts */
  vineetTitle: string;
  vineet: string[];
  /** Bal Manuhar — Little ones' invitation */
  balManuhar: {
    title: string;
    lines: string[];
    translation: string;
    names: string;
  };
  /** Sender / Contact card */
  sender: {
    title: string;
    names: string;
    address: string;
    phones: string[];
  };
}

export interface VenueDetails {
  label?: string;
  name: string;
  address: string;
  timings: string;
  image: string;
  mapQuery: string;
  lat: number | null;
  lng: number | null;
}

export interface WeddingConfig {
  bride: { name: string; parents: string; grandparents?: string; epithet?: string };
  groom: { name: string; displayName?: string; parents: string; grandparents?: string; epithet?: string };
  weddingDateTime: string;
  weddingDateLabel: string;
  invocation: string;
  shloka: string[];
  invitationVerse?: string[];
  invitationBody?: string;
  copy: {
    heroTagline: string; storyHeading: string; countdownHeading: string; rsvpHeading: string;
    finaleQuote: string; finaleNote: string; footer: string;
  };
  events: WeddingEvent[];
  story: StoryChapter[];
  venue: VenueDetails;
  secondaryVenue?: VenueDetails;
  family?: FamilyDetails;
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
  weddingDateTime: "2027-01-29T16:00:00+05:30",
  /** Pretty date shown in the UI */
  weddingDateLabel: "Friday, 29 January 2027",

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
      id: "haldi",
      theme: "haldi",
      name: "Haldi · हल्दी",
      tagline: "A little sunshine, turmeric and joyful blessings.",
      date: "Thursday, 28 January 2027",
      time: "11:00 AM",
      venue: "Rose Villa",
      address: "Labour Colony",
    },
    {
      id: "matripujan",
      theme: "sangeet",
      name: "Matri Pujan · मातृपूजन",
      tagline: "Seeking the sacred blessings of mothers and elders.",
      date: "Thursday, 28 January 2027",
      time: "4:00 PM",
      venue: "Rose Villa",
      address: "Labour Colony",
    },
    {
      id: "mehendi",
      theme: "mehendi",
      name: "Mehendi · मेंहदी",
      tagline: "A celebration of colors, laughter and beautiful traditions.",
      date: "Thursday, 28 January 2027",
      time: "6:00 PM",
      venue: "Rose Villa",
      address: "Labour Colony",
    },
    {
      id: "wedding",
      theme: "wedding",
      name: "Baraat Nikasi · बारात निकासी",
      tagline: "The royal procession begins.",
      date: "Friday, 29 January 2027",
      time: "4:00 PM",
      venue: "Rose Villa",
      address: "Labour Colony",
      note: "Baraat departure from Rose Villa, Labour Colony",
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
      date: "29 · 01 · 2027",
      text: "And now, around the sacred fire, seven steps and seven vows — the beginning of our forever.",
      image: "/images/story-5.svg",
      alt: "Muskan and Mohak — the wedding",
    },
  ],

  venue: {
    label: "Baraat Nikasi · बारात निकासी",
    name: "Rose Villa",
    address: "Labour Colony",
    timings: "Celebrations on 28 January · Baraat Nikasi on Friday, 29 January 2027, 4:00 PM",
    /** Optional photo. Leave "" to show the illustrated palace. */
    image: "",
    /** Used for the embedded map and the Get Directions button */
    mapQuery: "Rose Villa, Labour Colony, Kanpur",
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
    enabled: false,
    maxGuests: 10,
    /** Shown under the RSVP heading */
    deadline: "Kindly respond by 15 January 2027",
  },

  seo: {
    title: "Muskan & Mohak · Wedding Invitation",
    description:
      "With the blessings of our elders, we joyfully invite you to celebrate the wedding of Muskan & Mohak — 29 January 2027.",
  },
};

/**
 * Bride-side wedding configuration — transcribed from Muskan's printed
 * wedding invitation cards (including handwritten corrections):
 *  - Wedding date corrected: 01 Jan -> 29 Jan 2027 (Friday)
 *  - Bal Manuhar name corrected: तशी -> ताशी (Taashi)
 *  - Wedding venue landmark added: Near (नियर) Shatabdi Travels, Kanpur
 */
export const brideWedding: WeddingConfig = {
  bride: {
    name: "Muskan",
    epithet: "हृदयकणिका",
    grandparents: "Smt. Pushplata Srivastava & Late Mahendra Swaroop Srivastava",
    parents: "Smt. Rita & Shri Vijay Srivastava",
  },
  groom: {
    name: "Mohak",
    displayName: "Mohak (Atin)",
    epithet: "हृदयांश",
    grandparents: "Late Kamini Srivastava & Late Prem Prakash Srivastava",
    parents: "Smt. Abhilasha Srivastava & Late Vijay Kumar Srivastava",
  },

  /** Ceremony start, with timezone. Drives the countdown. */
  weddingDateTime: "2027-01-29T20:00:00+05:30",
  /** Pretty date shown in the UI */
  weddingDateLabel: "Friday, 29 January 2027",

  invocation: "॥ श्री गणेशाय नमः ॥",
  shloka: [
    "ऋद्धि सिद्धि के सहित पधारो, गौरी पुत्र गणेश ।",
    "कुटुम्ब सहित सब देव पधारो, ब्रह्मा, विष्णु, महेश ॥",
  ],
  invitationVerse: [
    "वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः ।",
    "निर्विघ्नं कुरु मे देव, सर्वकार्येषु सर्वदा ॥",
  ],
  invitationBody:
    "With the boundless grace of the Almighty and blessings of our elders, we cordially invite you to grace the auspicious wedding ceremony of Muskan & Mohak (Atin) and bless the newlyweds.",

  copy: {
    heroTagline: "Two hearts, one beautiful journey.",
    storyHeading: "Every beautiful story has a beginning...",
    countdownHeading: "The countdown to forever begins...",
    rsvpHeading: "We would be delighted to have you with us.",
    finaleQuote: "Two souls, one destiny, a lifetime of togetherness.",
    finaleNote: "Your gracious presence and blessings will make our celebration truly memorable.",
    footer: "With love, The Srivastava Family",
  },

  events: [
    {
      id: "haldi",
      theme: "haldi",
      name: "Haldi · हल्दी",
      tagline: "A little sunshine, turmeric and joyful blessings.",
      date: "Thursday, 28 January 2027",
      time: "12:00 PM (दोपहर 12 बजे)",
      venue: "Samriddhi Lawn (समृधी लॉन)",
      address: "150, E-Block, Shyam Nagar, Kanpur (Near Oxford School)",
    },
    {
      id: "matripujan",
      theme: "sangeet",
      name: "Matri Pujan · मातृपूजन",
      tagline: "Seeking the sacred blessings of mothers and elders.",
      date: "Thursday, 28 January 2027",
      time: "4:00 PM (सायं 4 बजे)",
      venue: "Shyam Nagar, Kanpur",
      address: "Kanpur, Uttar Pradesh",
      note: "Manglik Karyakram",
    },
    {
      id: "mehendi",
      theme: "mehendi",
      name: "Mehendi · मेंहदी",
      tagline: "A celebration of colors, laughter and beautiful traditions.",
      date: "Thursday, 28 January 2027",
      time: "5:00 PM (सायं 5 बजे)",
      venue: "Samriddhi Lawn (समृधी लॉन)",
      address: "150, E-Block, Shyam Nagar, Kanpur (Near Oxford School)",
    },
    {
      id: "sangeet",
      theme: "sangeet",
      name: "Sangeet · संगीत",
      tagline: "An evening filled with music, dance and unforgettable memories.",
      date: "Thursday, 28 January 2027",
      time: "6:00 PM (सायं 6 बजे)",
      venue: "Samriddhi Lawn (समृधी लॉन)",
      address: "150, E-Block, Shyam Nagar, Kanpur (Near Oxford School)",
    },
    {
      id: "wedding",
      theme: "wedding",
      name: "Shubh Vivah · शुभ विवाह",
      tagline: "दाम्पत्य सूत्र बन्धन — The beginning of forever.",
      date: "Friday, 29 January 2027",
      time: "8:00 PM (सायं 8 बजे)",
      venue: "Hotel Cozzet Royale",
      address: "Fazalganj Chauraha, Near Shatabdi Travels, Kanpur",
      note: "Followed by Bheegi Palken (Vidaai) on Saturday, 30 January 2027",
    },
    {
      id: "vidaai",
      theme: "mehendi",
      name: "Bheegi Palken · भीगी पलकें",
      tagline: "A heartfelt farewell filled with love and lifelong blessings.",
      date: "Saturday, 30 January 2027",
      time: "दिन शनिवार",
      venue: "Hotel Cozzet Royale",
      address: "Fazalganj Chauraha, Near Shatabdi Travels, Kanpur",
    },
  ],

  story: wedding.story.map((ch) =>
    ch.chapter === "Chapter V" ? { ...ch, date: "29 · 01 · 2027" } : ch,
  ),

  venue: {
    label: "Wedding Venue · स्वागत स्थल",
    name: "Hotel Cozzet Royale",
    address: "Fazalganj Chauraha, Near Shatabdi Travels, Kanpur, Uttar Pradesh",
    timings: "Shubh Vivah on Friday, 29 January 2027 · 8:00 PM onwards",
    image: "",
    mapQuery: "Hotel Cozzet Royale, Fazalganj Chauraha, Shatabdi Travels, Kanpur",
    lat: null,
    lng: null,
  },

  secondaryVenue: {
    label: "Haldi, Mehendi & Sangeet · कार्यस्थल",
    name: "Samriddhi Lawn (समृधी लॉन)",
    address: "150, E-Block, Shyam Nagar, Near Oxford School, Kanpur, Uttar Pradesh",
    timings: "Thursday, 28 January 2027 · Haldi 12 PM · Mehendi 5 PM · Sangeet 6 PM",
    image: "",
    mapQuery: "Samriddhi Lawn, 150 E-Block, Shyam Nagar, Oxford School, Kanpur",
    lat: null,
    lng: null,
  },

  family: {
    darshanabhilashiTitle: "दर्शनाभिलाषी · Eager to Welcome You",
    darshanabhilashi: [
      "Aarti – Sanjay",
      "Shilpi – Neeraj",
      "Jyoti – Vimal",
      "Ruchi – Dheeraj",
      "Aarushi – Tarun",
      "Prashant, Varun, Shikhar",
      "Shobhit, Harsh, Shubhi, Dhruv",
      "Shubh, Shreyash & Entire Srivastava Family",
    ],
    vineetTitle: "विनीत · With Warm Regards",
    vineet: [
      "Pushplata Srivastava",
      "Mithlesh Srivastava",
      "Reena & Shailendra Srivastava",
      "Simita & Ravindra Srivastava",
    ],
    balManuhar: {
      title: "बाल मनुहार · A Special Invite",
      lines: [
        "नन्हे-नन्हे पाँव हमारे कैसे आऊँ बुलाने को,",
        "मेरी दीदी की शादी में भूल न जाना आने को ।",
      ],
      translation: "With our tiny little feet, how do we come to invite you? Please don't forget to come to our Didi's wedding!",
      names: "Anika & Taashi (अनिका, ताशी)",
    },
    sender: {
      title: "प्रेषक · From",
      names: "Smt. Rita & Shri Vijay Srivastava",
      address: "79-B Block, Shyam Nagar, Kanpur",
      phones: ["9389193148", "9415486441"],
    },
  },

  music: wedding.music,

  rsvp: {
    enabled: false,
    maxGuests: 10,
    deadline: "Kindly respond by 15 January 2027",
  },

  seo: {
    title: "Muskan & Mohak · Bride's Side Wedding Invitation",
    description:
      "Smt. Rita & Shri Vijay Srivastava joyfully invite you to celebrate the wedding of Muskan & Mohak (Atin) — 29 January 2027, Kanpur.",
  },
};

export const mapsEmbedUrl = (venue: VenueDetails = wedding.venue) => {
  const { lat, lng, mapQuery } = venue;
  const q = lat !== null && lng !== null ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
};

export const mapsDirectionsUrl = (venue: VenueDetails = wedding.venue) => {
  const { lat, lng, mapQuery } = venue;
  const q = lat !== null && lng !== null ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
};
