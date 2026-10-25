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
  testOnMobile: { en: "Test on Mobile (QR Code)", ta: "மொபைலில் சோதிக்கவும் (QR Code)" },
  mobileQrTitle: { en: "Scan to Test on Mobile", ta: "மொபைலில் சோதிக்க ஸ்கேன் செய்யவும்" },
  mobileQrSub: {
    en: "Open this app instantly on any phone with Expo Go or mobile browser",
    ta: "Expo Go அல்லது மொபைல் உலாவி மூலம் எந்த போனிலும் இந்த செயலியை உடனடியாகத் திறக்கவும்",
  },
  expoGoTab: { en: "Expo Go (Native)", ta: "Expo Go (செயலி)" },
  browserTab: { en: "Mobile Browser", ta: "மொபைல் உலாவி" },
  howToUseExpoGo: { en: "How to open with Expo Go", ta: "Expo Go-வில் திறப்பது எப்படி" },
  step1: {
    en: "1. Install 'Expo Go' from App Store (iOS) or Google Play (Android).",
    ta: "1. App Store (iOS) அல்லது Google Play (Android)-ல் இருந்து 'Expo Go' செயலியை நிறுவவும்.",
  },
  step2: {
    en: "2. iPhone: Open Camera app and point at the QR code.\n   Android: Open Expo Go app and tap 'Scan QR code'.",
    ta: "2. iPhone: கேமராவைத் திறந்து QR குறியீட்டை நோக்கிப் பிடிக்கவும்.\n   Android: Expo Go செயலியைத் திறந்து 'Scan QR code' என்பதைத் தட்டவும்.",
  },
  step3: {
    en: "3. The app will launch with smooth native performance & gestures!",
    ta: "3. முழு மொபைல் வேகத்துடனும் சைகைகளுடனும் செயலி உடனடியாகத் தொடங்கும்!",
  },
  copyExpoUrl: { en: "Copy Expo URL", ta: "Expo முகவரியை நகலெடு" },
  copyWebUrl: { en: "Copy Web Link", ta: "இணைய முகவரியை நகலெடு" },
  copied: { en: "Copied to clipboard! ✓", ta: "நகலெடுக்கப்பட்டது! ✓" },
  publishNote: {
    en: "Tip: For a permanent app or standalone Android APK, use the 'Publish' button at the top-right of your workspace.",
    ta: "குறிப்பு: நிரந்தர ஆப் அல்லது Android APK பதிவிறக்கத்திற்கு, உங்கள் திரையின் மேல் வலதுபுறத்தில் உள்ள 'Publish' பொத்தானைப் பயன்படுத்தவும்.",
  },
  chooseBoard: { en: "Choose your +2 board", ta: "உங்கள் +2 வாரியத்தைத் தேர்ந்தெடுங்கள்" },
  chooseBoardSub: {
    en: "Start with the board you studied in, then pick your stream.",
    ta: "நீங்கள் படித்த வாரியத்தில் தொடங்கி, உங்கள் பிரிவைத் தேர்ந்தெடுங்கள்.",
  },
  streams: { en: "streams", ta: "பிரிவுகள்" },
  pickStream: { en: "Pick your stream", ta: "உங்கள் பிரிவைத் தேர்ந்தெடுங்கள்" },
  boardStructure: { en: "How subjects are structured", ta: "பாட அமைப்பு" },
  authority: { en: "Authority", ta: "அதிகாரம்" },
  groupCodes: { en: "Group codes", ta: "பிரிவுக் குறியீடுகள்" },
  coreSubjects: { en: "Core subjects", ta: "முதன்மைப் பாடங்கள்" },
  tapToRefine: {
    en: "Tap your subject to see courses for your exact combination.",
    ta: "உங்கள் சரியான பாடச் சேர்க்கைக்கான படிப்புகளைக் காண உங்கள் பாடத்தைத் தட்டவும்.",
  },
  compareBoards: { en: "State Board vs CBSE", ta: "மாநில வாரியம் vs CBSE" },
  stateBoard: { en: "State Board", ta: "மாநில வாரியம்" },
  orBrowseGroup: { en: "Or browse by subject group", ta: "அல்லது பாடப் பிரிவின்படி பார்க்க" },
  poweredNote: {
    en: "Based on the Tamil Nadu +2 Career Decision Chart 2026-27 and the +2 Streams & Courses Guide (State Board & CBSE).",
    ta: "தமிழ்நாடு +2 வாழ்க்கைத் தேர்வு அட்டவணை 2026-27 மற்றும் +2 பிரிவுகள் & பாடநெறிகள் வழிகாட்டி (மாநில வாரியம் & CBSE) அடிப்படையில்.",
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
