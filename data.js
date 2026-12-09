/* =========================================================
   EDIT THIS FILE ONLY. Everything on the website comes from here.
   Anything in [square brackets] is a placeholder: replace it.
   To hide a section, set its list to [] (empty).
   ========================================================= */

const DATA = {
  // ---------- Basic info ----------
  logo: "JK",
  name: "Muhammad Jamil",
  title: "Mobile App Developer",
  tagline: "I design, build and ship iOS and Android apps that people enjoy using, from first idea to App Store and Google Play.",
  location: "Pakistan · Available for remote work",
  cvFile: "assets/Jamil-Resume.pdf",          // put your CV PDF in the assets folder with this name

  // Small numbers shown under the hero. Use real numbers only.
  stats: [
    { value: "[X]+", label: "Years experience" },
    { value: "[X]+", label: "Apps shipped" },
    { value: "99%+", label: "Crash-free rate achieved" },
    { value: "iOS & Android", label: "Native platforms" }
  ],

  // ---------- About ----------
  about: [
    "I'm a mobile developer focused on native iOS (Swift, SwiftUI) and Android (Kotlin). I've built apps across e-commerce, SaaS, keyboards and AI-powered products.",
    "I handle the full cycle: architecture, UI, API integration, testing, release, and App Store optimization after launch. I care about clean code, smooth performance and apps that stay stable as they grow."
  ],

  // ---------- Tech stack ----------
  skills: [
    { group: "iOS", items: ["Swift", "SwiftUI", "UIKit", "Combine", "Core Data", "StoreKit", "Keyboard Extensions"] },
    { group: "Android", items: ["Kotlin", "Jetpack Compose", "Coroutines", "Room", "Play Billing"] },
    { group: "Backend & Services", items: ["Firebase", "REST APIs", "Push Notifications", "Analytics", "Crashlytics"] },
    { group: "Release & Growth", items: ["App Store Connect", "Google Play Console", "TestFlight", "ASO", "In-App Purchases"] }
  ],

  // ---------- Projects (the most important part) ----------
  // screenshots: put images in assets/projects/ and list them, e.g. ["assets/projects/app1-1.png"]
  // Leave screenshots empty [] to show a styled placeholder phone.
  // links: leave a link "" to hide that button.
  projects: [
    {
      name: "S2K Keyboard Apps",
      type: "Keyboard · iOS & Android",
      summary: "[Describe the keyboard apps: languages supported, what makes them useful, who uses them.]",
      did: [
        "[Built the custom keyboard extension and main app]",
        "[Localized store listings and ran ASO per market]",
        "[Managed pricing and regional promotions on App Store and Play]"
      ],
      result: "[e.g. 10K+ downloads across X countries]",
      tech: ["Swift", "Keyboard Extension", "Kotlin", "ASO"],
      screenshots: [],
      accent: "#2f8cff",
      links: { appStore: "", playStore: "", caseStudy: "" }
    },
    {
      name: "Crash Fix & Stability Project",
      type: "Client work · iOS & Android",
      summary: "A client's live apps were losing users to crashes. I reviewed the crash reports, found the root causes and shipped fixes.",
      did: [
        "Analysed top crash clusters from Crashlytics and store vitals",
        "Fixed the highest-impact crashes first and added safeguards",
        "Shipped and verified the fixes through staged releases"
      ],
      result: "iOS crash-free rate raised above 99%",
      tech: ["Swift", "Crashlytics", "Kotlin", "Play Vitals"],
      screenshots: [],
      accent: "#22d3ff",
      links: { appStore: "", playStore: "", caseStudy: "" }
    },
    {
      name: "Rabta",
      type: "Product · In design",
      summary: "A company-finder app for job seekers in Pakistan: discover tech companies, see who's hiring, build a CV and find internships.",
      did: [
        "Planned the MVP scope and user flows",
        "Designed 8 core screens, including CV builder and internships",
        "Prepared the design handoff for development"
      ],
      result: "MVP in development",
      tech: ["SwiftUI", "Jetpack Compose", "Firebase"],
      screenshots: [],
      accent: "#7c5cff",
      links: { appStore: "", playStore: "", caseStudy: "" }
    },
    {
      name: "[Project Name]",
      type: "[E-commerce / SaaS / AI] · [Platform]",
      summary: "[One or two lines: what the app does and who it's for.]",
      did: ["[What you built]", "[A hard problem you solved]", "[How you shipped it]"],
      result: "[A real number: downloads, rating, revenue, speed, crash-free rate]",
      tech: ["[Tech]", "[Tech]"],
      screenshots: [],
      accent: "#1fb58f",
      links: { appStore: "", playStore: "", caseStudy: "" }
    }
  ],

  // ---------- Services ----------
  services: [
    { title: "New App Development", text: "Native iOS and Android apps built from your idea or designs, ready for the stores." },
    { title: "Crash & Bug Fixing", text: "Find and fix the crashes and bugs that hurt your ratings and retention." },
    { title: "Store Publishing & ASO", text: "App Store and Google Play setup, review readiness, and listings that rank." },
    { title: "AI Features", text: "Add chat, smart search, recommendations and other AI features to your app." }
  ],

  // ---------- Experience (newest first) ----------
  experience: [
    { role: "[Senior iOS Developer]", company: "[Company Name]", period: "[2023 – Present]", text: "[One line on what you did and achieved.]" },
    { role: "Freelance Mobile Developer", company: "Fiverr & direct clients", period: "[Year – Present]", text: "iOS and Android development, crash fixing and store publishing for clients worldwide." },
    { role: "[iOS Developer]", company: "[Company Name]", period: "[Year – Year]", text: "[One line on what you did and achieved.]" }
  ],

  // ---------- Testimonials (REAL reviews only, copied exactly) ----------
  testimonials: [
    { quote: "[Paste a real client review here, word for word.]", author: "[First name]", place: "[Country] · Fiverr" },
    { quote: "[Paste a second real client review here.]", author: "[First name]", place: "[Country] · Fiverr" }
  ],

  // ---------- Contact ----------
  // Leave any link "" to hide it.
  contact: {
    email: "[you@example.com]",
    linkedin: "[https://www.linkedin.com/in/your-profile]",
    github: "[https://github.com/yourusername]",
    x: "",
    fiverr: ""
  }
};
