import { usePrefs, Lang } from "@/src/prefs";

// UI chrome strings. Content (course/category names) comes bilingual from the API.
const STRINGS = {
  appName: { en: "Pathway", ta: "வழிகாட்டி" },
  tagline: {
    en: "Find your line of study after +2",
    ta: "+2 முடித்த பிறகு உங்கள் படிப்பை கண்டறியுங்கள்",
  },
  heroTitle: {
    en: "Your future starts\nwith one choice",
    ta: "உங்கள் எதிர்காலம்\nஒரு தேர்வில் தொடங்குகிறது",
  },
  browseByGroup: { en: "Browse by +2 Group", ta: "+2 பிரிவின்படி பார்க்க" },
  aiCounselor: { en: "AI Counselor", ta: "AI ஆலோசகர்" },
  guidedTitle: { en: "Which group did you take?", ta: "நீங்கள் எடுத்த பிரிவு எது?" },
  guidedSub: {
    en: "Pick your +2 group and we'll show the fields open to you.",
    ta: "உங்கள் +2 பிரிவைத் தேர்ந்தெடுங்கள், உங்களுக்கான துறைகளைக் காட்டுகிறோம்.",
  },
  topFields: { en: "Explore fields of study", ta: "படிப்புத் துறைகளை ஆராயுங்கள்" },
  allFields: { en: "All Fields", ta: "அனைத்து துறைகள்" },
  categories: { en: "categories", ta: "துறைகள்" },
  courses: { en: "courses", ta: "பாடநெறிகள்" },
  course: { en: "course", ta: "பாடநெறி" },
  background: { en: "+2 Background", ta: "+2 தகுதி" },
  admission: { en: "Admission Route", ta: "சேர்க்கை வழி" },
  filterByGroup: { en: "Filter by group", ta: "பிரிவின்படி வடிகட்டு" },
  all: { en: "All", ta: "அனைத்தும்" },
  recommended: { en: "Fields open to you", ta: "உங்களுக்கான துறைகள்" },
  quickMap: { en: "Where this group can lead", ta: "இந்தப் பிரிவு அழைத்துச் செல்லும் இடம்" },
  viewCourses: { en: "View courses", ta: "பாடநெறிகளைப் பார்க்க" },
  settings: { en: "Settings", ta: "அமைப்புகள்" },
  appearance: { en: "Appearance", ta: "தோற்றம்" },
  language: { en: "Language", ta: "மொழி" },
  light: { en: "Light", ta: "வெளிச்சம்" },
  dark: { en: "Dark", ta: "இருள்" },
  system: { en: "System", ta: "சாதனம்" },
  about: { en: "About", ta: "பற்றி" },
  eligibilityKey: { en: "Eligibility key", ta: "தகுதி விளக்கம்" },
  disclaimer: { en: "Important note", ta: "முக்கிய குறிப்பு" },
  home: { en: "Home", ta: "முகப்பு" },
  browse: { en: "Browse", ta: "துறைகள்" },
  counselor: { en: "Counselor", ta: "ஆலோசகர்" },
  counselorWelcome: {
    en: "Hi, I'm Vazhi 👋\nAsk me anything about courses after +2.",
    ta: "வணக்கம், நான் வழி 👋\n+2 முடித்த பிறகான படிப்புகள் குறித்து கேளுங்கள்.",
  },
  askPlaceholder: { en: "Ask about your options...", ta: "உங்கள் விருப்பங்களைக் கேளுங்கள்..." },
  send: { en: "Send", ta: "அனுப்பு" },
  startOver: { en: "Choose again", ta: "மீண்டும் தேர்ந்தெடு" },
  goHome: { en: "Home", ta: "முகப்பு" },
  loadError: { en: "Something went wrong.", ta: "ஏதோ தவறு நடந்தது." },
  retry: { en: "Retry", ta: "மீண்டும் முயற்சி" },
  noCourses: { en: "No courses here right now.", ta: "இப்போது பாடநெறிகள் இல்லை." },
  search: { en: "Search", ta: "தேடு" },
  searchPlaceholder: { en: "Search 345+ courses...", ta: "345+ பாடநெறிகளைத் தேடுங்கள்..." },
  startTyping: {
    en: "Type at least 2 letters to find courses by name.",
    ta: "பாடநெறிகளைத் தேட குறைந்தது 2 எழுத்துகளைத் தட்டச்சு செய்யவும்.",
  },
  noResults: {
    en: "No courses found. Try another name.",
    ta: "பாடநெறிகள் கிடைக்கவில்லை. வேறு பெயரை முயற்சிக்கவும்.",
  },
  howToReach: { en: "How to reach this course", ta: "இந்தப் பாடநெறியை அடையும் வழி" },
  eligibleGroups: { en: "Eligible +2 groups", ta: "தகுதியான +2 பிரிவுகள்" },
  admissionPath: { en: "Admission path", ta: "சேர்க்கை வழி" },
  poweredNote: {
    en: "Based on the Tamil Nadu +2 Career Decision Chart 2026-27.",
    ta: "தமிழ்நாடு +2 வாழ்க்கைத் தேர்வு அட்டவணை 2026-27 அடிப்படையில்.",
  },
} as const;

export type StringKey = keyof typeof STRINGS;

export function tFor(lang: Lang, key: StringKey): string {
  return STRINGS[key][lang];
}

export function useT() {
  const { lang } = usePrefs();
  const t = (key: StringKey) => STRINGS[key][lang];
  // Picks the language-appropriate field, with the other language as secondary.
  const pick = (obj: any, base: string) => ({
    primary: lang === "ta" ? obj[`${base}_ta`] : obj[`${base}_en`],
    secondary: lang === "ta" ? obj[`${base}_en`] : obj[`${base}_ta`],
  });
  return { t, lang, pick };
}
