/* =========================================================
   EDIT THIS FILE ONLY. Everything on the website comes from here.
   To hide a section, set its list to [] (empty).
   ========================================================= */

const DATA = {
  // ---------- Basic info ----------
  logo: "JK",
  name: "Muhammad Jamil",
  title: "AI & Mobile Engineer",
  role: "Senior Mobile & AI Integration Engineer · iOS Team Lead",
  tagline: "I bring AI into real apps: voice keyboards, LLM features, live transcription and translation, built natively for iOS and Android and shipped to both stores.",
  location: "Islamabad, Pakistan · Open to remote work",
  cvFile: "assets/Jamil-Resume.pdf",

  stats: [
    { value: "14+", label: "Years building apps" },
    { value: "72", label: "Projects completed on Fiverr" },
    { value: "4.8 ★", label: "From 57 client reviews" },
    { value: "Top Rated", label: "Fiverr seller badge" }
  ],

  // ---------- About ----------
  aboutHeading: "Bringing AI into apps people use every day",
  about: [
    "I'm a senior mobile engineer with 14 years of building and shipping iOS and Android apps, now focused on AI integration. I connect OpenAI and Gemini to real products: AI voice keyboards, assistants, translation, e-commerce and subscription apps.",
    "Most recently I built Cherify, a real-time AI voice keyboard, and Talk The Hebrew, an AI keyboard with translation, voice typing and camera scan. Before that I led the iOS team at Eddress, delivering white-label e-commerce and delivery apps for brands across the Middle East.",
    "I work directly with clients from first requirements to App Store and Google Play launch, with clear scope, honest estimates and testing notes."
  ],

  // ---------- Tech stack ----------
  skills: [
    { group: "AI Integration", items: ["OpenAI API", "Gemini API", "LLM features", "Speech-to-text", "Real-time audio streaming", "AI translation & rewriting", "OCR / camera scan", "Text-to-speech"] },
    { group: "iOS", items: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Keyboard Extensions", "StoreKit", "MVVM", "Clean Architecture"] },
    { group: "Android & Backend", items: ["Kotlin", "Google Play Billing", "Firebase", "REST APIs", "Google Maps", "Right-to-left languages"] },
    { group: "Payments & Delivery", items: ["Stripe", "PayFort", "Authorize.Net", "Fastlane", "GitHub Actions CI/CD", "App Store & Play review", "ASO"] }
  ],

  // ---------- Projects ----------
  // screenshots: put images in assets/projects/ and list them, e.g. ["assets/projects/cherify-1.png"]
  // links: list of buttons { label, url }
  projects: [
    {
      name: "Cherify: AI Voice Keyboard Pro",
      type: "AI · Voice keyboard · iOS & Android",
      summary: "A real-time AI voice keyboard that works inside any app. Speak, and it transcribes, rewrites and translates your words through an AI backend.",
      did: [
        "Built the iOS and Android apps, connecting live voice capture to the AI backend",
        "Kept streaming audio stable inside the iOS keyboard extension's strict memory limits, so transcription feels instant without crashes",
        "Set up subscriptions with StoreKit and Google Play Billing and took both apps through store review"
      ],
      result: "Live on the App Store and Google Play",
      tech: ["Swift", "SwiftUI", "Keyboard Extension", "Kotlin", "Speech-to-text", "LLM", "StoreKit"],
      screenshots: [],
      accent: "#e0457b",
      links: [
        { label: "App Store", url: "https://apps.apple.com/pk/app/cherify-ai-voice-keyboard-pro/id6761413205" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.cherify.keyboard" }
      ]
    },
    {
      name: "Talk The Hebrew Keyboard",
      type: "AI · Translation keyboard · iOS & Android",
      summary: "A full AI-powered Hebrew keyboard that works in every app, with real-time Hebrew and English translation, voice typing and camera scan.",
      did: [
        "Built a native Hebrew keyboard with right-to-left typing, vowel marks (Niqqud) and Paleo Hebrew script at native speed",
        "Added real-time translation, voice typing, camera scan and translate (OCR) and text-to-speech",
        "Built Firebase Auth and Firestore sync plus a full subscription system, shipped end to end on both stores"
      ],
      result: "Live on the App Store and Google Play",
      tech: ["Swift", "SwiftUI", "Kotlin", "AI translation", "OCR", "Firebase", "Subscriptions"],
      screenshots: [],
      accent: "#2f8cff",
      links: [
        { label: "App Store", url: "https://apps.apple.com/pk/app/talk-the-hebrew-keyboard/id6800686536" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.lamadyahu.talkthehebrew" }
      ]
    },
    {
      name: "White-Label E-Commerce & Delivery Apps",
      type: "E-commerce · Eddress · iOS Team Lead",
      summary: "A platform of branded shopping and delivery apps for retail and restaurant brands across the Middle East.",
      did: [
        "Led the iOS team: architecture decisions, sprint planning, code reviews and mentoring",
        "Integrated secure payments with PayFort, Stripe and Authorize.Net",
        "Kept apps App Store compliant and improved stability through crash monitoring and fixes"
      ],
      result: "8+ branded apps shipped, including Envios Pet, PeepPeep, AFC Gourmet and My Barista",
      tech: ["Swift", "Objective-C", "MVVM", "Payments", "Google Maps", "Crash analytics"],
      screenshots: [],
      accent: "#1fb58f",
      links: [
        { label: "Envios Pet", url: "https://apps.apple.com/pk/app/envios-pet-petshop-delivery/id1494697865" },
        { label: "PeepPeep", url: "https://apps.apple.com/pk/app/peeppeep/id6538722099" },
        { label: "AFC Gourmet", url: "https://apps.apple.com/pk/app/afc-gourmet/id1502899378" },
        { label: "My Barista", url: "https://apps.apple.com/pk/app/my-barista/id1367861444" },
        { label: "BeepBeep", url: "https://apps.apple.com/pk/app/beepbeep/id1588939564" },
        { label: "Oyanow", url: "https://apps.apple.com/pk/app/oyanow/id1248784384" },
        { label: "Pronto Shopping", url: "https://apps.apple.com/pk/app/pronto-shopping/id1621448175" },
        { label: "Jet Groceries", url: "https://apps.apple.com/pk/app/jet-groceries/id1472247279" }
      ]
    },
    {
      name: "App Rescue: Crashes & Store Rejections",
      type: "Client work · iOS & Android",
      summary: "Live apps that were crashing, stuck in App Review or half-built with AI tools. I find the root cause, fix it properly and get the app live.",
      did: [
        "Analysed crash clusters from Crashlytics and store vitals and fixed the highest-impact crashes first",
        "Resolved App Store and Google Play rejections and got apps approved",
        "Finished and stabilised apps started in AI builders like Lovable, Bolt and Cursor"
      ],
      result: "Raised a client's iOS crash-free rate above 99%",
      tech: ["Swift", "Kotlin", "Crashlytics", "App Review", "Play Vitals"],
      screenshots: [],
      accent: "#22d3ff",
      links: []
    },
    {
      name: "Healthcare & Lifestyle Apps",
      type: "CitrusBits · US clients · iOS",
      summary: "iOS apps in healthcare and lifestyle for US clients, from requirements and UI mockups to App Store release.",
      did: [
        "Gathered requirements with clients and wrote user stories",
        "Designed UI mockups before development",
        "Built and shipped the apps on the App Store"
      ],
      result: "Apps including ChemoWave, TextPoet and The Winning Seat",
      tech: ["Swift", "Objective-C", "UIKit"],
      screenshots: [],
      accent: "#7c5cff",
      links: [
        { label: "ChemoWave", url: "https://itunes.apple.com/us/app/chemowave/id1199851760?mt=8" },
        { label: "TextPoet", url: "https://itunes.apple.com/us/app/textpoet/id1229982224?mt=8" },
        { label: "The Winning Seat", url: "https://itunes.apple.com/us/app/the-winning-seat/id1017603426?mt=8" }
      ]
    }
  ],

  // ---------- Services ----------
  services: [
    { title: "AI Integration", text: "Add OpenAI or Gemini to your app: assistants, smart search, rewriting, translation and voice features." },
    { title: "AI Voice & Keyboard Apps", text: "Custom keyboards and voice apps with real-time speech-to-text, translation and subscriptions." },
    { title: "App Rescue", text: "Fix crashes, build errors and App Store or Play rejections, and finish apps started in Lovable, Bolt or Cursor." },
    { title: "iOS & Android Apps", text: "Native apps from idea to launch, including payments, subscriptions and publishing on both stores." }
  ],

  // ---------- Experience (newest first) ----------
  experience: [
    { role: "Mobile & AI Integration Engineer", company: "Independent Contract Work", period: "Jan 2026 – Present", text: "Building and shipping AI-powered consumer apps end to end for international clients, including Cherify and Talk The Hebrew." },
    { role: "iOS Team Lead", company: "Eddress", period: "Feb 2023 – Dec 2025", text: "Led the iOS team building white-label e-commerce and delivery apps; owned architecture, sprint planning, code reviews and mentoring." },
    { role: "iOS Specialist", company: "Eddress", period: "Feb 2020 – Feb 2023", text: "Built scalable iOS apps in Swift and Objective-C, integrated secure payments and prepared releases for App Store review." },
    { role: "Senior Software Engineer", company: "CitrusBits Inc", period: "2016 – 2020", text: "Designed and built healthcare and lifestyle iOS apps for US clients." },
    { role: "Software Engineer", company: "Infomist Services Inc", period: "2014 – 2016", text: "Built attendance management, blood donor and internal business apps." },
    { role: "iOS Developer", company: "Sabeelonet Inc", period: "2012 – 2014", text: "Built iOS retail apps and early custom keyboard products." },
    { role: "Freelance Mobile Developer", company: "Fiverr · Top Rated", period: "2012 – Present", text: "72 projects completed for clients worldwide, rated 4.8 from 57 reviews." }
  ],

  // ---------- Testimonials (real Fiverr reviews, copied exactly) ----------
  testimonials: [
    { quote: "Mr. Muhammad’s exceptional work on my iPhone and Android applications was truly remarkable. His team maintained consistent communication throughout the entire project, ensuring that all my requirements were met and my app was uniquely crafted.", author: "Fiverr client", place: "United States" },
    { quote: "Working with Muhammad Jamil was an EXCEPTIONAL experience! His bug-free solutions and coding prowess exceeded expectations, making mobile app maintenance a breeze.", author: "Fiverr client", place: "United Arab Emirates" },
    { quote: "Great work on a very short notice. Very responsive and reasonable developer. Will use again. Thanks again!", author: "Fiverr client", place: "Thailand" },
    { quote: "Totally recommend this seller. He prefer Google meetings instead just writing the requirements so it's more effective and flexible way to complete the project. I would use this seller's services again.", author: "Fiverr client", place: "Finland" }
  ],

  // ---------- Contact ----------
  contact: {
    email: "jamilshazad123@gmail.com",
    linkedin: "https://www.linkedin.com/in/muhammad-jamil-31601662/",
    fiverr: "https://www.fiverr.com/jamilshazad",
    stackoverflow: "https://stackoverflow.com/users/1328096/jamil",
    github: "",
    x: ""
  }
};
