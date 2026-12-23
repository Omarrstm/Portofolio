export const personalInfo = {
  name: "Omar Rostom",
  title: "Computer Engineer",
  tagline: "I turn ideas into full-stack products that actually ship.",
  about:
    "I'm a 22-year-old Computer Engineer freshly graduated from Altınbaş University in Istanbul. I enjoy building things end-to-end — whether that's customizing ERP modules, analyzing data pipelines, or shipping web apps. I've gained hands-on experience through a software development internship and data analysis work, and I'm fluent in Arabic, English, and conversational Turkish. Currently open to full-time Software Engineer opportunities.",
  email: "omarrestom11@gmail.com",
  github: "https://github.com/Omarrstm",
  linkedin: "https://www.linkedin.com/in/omar-rostom-11873a182/",
  whatsapp: "https://wa.me/905314718803",
  location: "Istanbul, Turkey",
};

export const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "C", "C++", "SQL"],
  Frontend: ["React", "Next.js", "React Native", "HTML", "CSS", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Supabase", "Prisma", "Odoo"],
  Tools: ["Git", "GitHub", "Linux", "VS Code", "Microsoft Office"],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  status?: string;
  /** Screenshot path under /public, e.g. "/projects/hirelight.webp" (16:10). */
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Hirelight",
    description:
      "An AI job-application assistant. Upload a CV (PDF or Word) and it becomes an editable profile; paste a job post to get a match score, missing skills, and CV bullets tailored to that job, then write a cover letter in English, Turkish, or Arabic and track every application on a kanban board with follow-up reminders. The AI only rewords real experience: every suggestion is checked in code against the profile, and anything it can't trace back is dropped. Includes PDF export, a Chrome extension that saves LinkedIn jobs with one-click connect, row-level security on every table, and 76 security tests run against a real database.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Claude API", "Tailwind CSS", "Vitest", "Chrome Extension"],
    github: "https://github.com/Omarrstm/Hirelight",
    live: "",
    image: "/projects/hirelight.webp",
  },
  {
    title: "Gezo",
    description:
      "A social mobile app that keeps every restaurant, café, and bar you go to. Check in with photos, ratings, and dishes, follow where friends go, settle on a place with group polls that also work from a web link, and look back on it all with passport stamps, streaks, and a yearly Wrapped. Runs on Supabase with row-level security on all 27 tables. Check-ins only count toward streaks and ranks once GPS or the photo's location confirms the visit, that position is never stored, and the friends feed went from about 3 s to 9 ms on a test database of 120,000 visits. Available in English and Turkish.",
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "PostGIS", "OpenStreetMap"],
    github: "",
    live: "https://gezo.vercel.app",
    status: "In development",
    image: "/projects/gezo.webp",
  },
  {
    title: "VYBE",
    description:
      "A party and events mobile app for iOS and Android, aimed at the Turkish market. Built with Expo Router on a Supabase backend using row-level security, Edge Functions, and push notifications, with English and Turkish localization (following the phone's language, switchable in settings) and payments built around Turkish payment methods.",
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
    github: "",
    live: "",
    status: "In development",
    image: "/projects/vybe.webp",
  },
  {
    title: "FitFork",
    description:
      "A two-sided marketplace connecting home cooks with buyers who care about their macros. Cooks list meals with full nutrition breakdowns and diet tags; buyers filter by macros/diet, place orders through a real status lifecycle, and leave ratings/reviews. Hand-rolled auth, schema, and API layer rather than a backend-as-a-service, backed by automated tests and CI running on every push.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Vitest", "Tailwind CSS"],
    github: "https://github.com/Omarrstm/FitFork",
    live: "https://fitfork-ochre.vercel.app",
    image: "/projects/fitfork.webp",
  },
  {
    title: "TheTouristGuide",
    description:
      "A full-stack travel review platform where travelers rate and review places, message local guides, and plan trips into shareable itineraries. Includes an interactive map (Leaflet/OpenStreetMap), an admin moderation queue for reported content, in-app and email notifications, and guide ratings — all backed by a normalized Postgres schema with 15+ Prisma models.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Leaflet"],
    github: "https://github.com/Omarrstm/TheTouristGuide",
    live: "https://the-tourist-guide.vercel.app",
    image: "/projects/thetouristguide.webp",
  },
  {
    title: "Gym Tracker",
    description:
      "A self-hosted workout tracker for planning training programs and logging sessions. Build weekly programs with per-exercise targets, log sets against today's workout, and track progress with PR detection and an estimated 1RM chart, plus body-stat tracking with BMI/BMR and a configurable rest timer.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Resend"],
    github: "https://github.com/Omarrstm/Gym-tracker",
    live: "https://gym-tracker-chi-tawny.vercel.app",
    image: "/projects/gym-tracker.webp",
  },
];

export const experience = [
  {
    role: "Software Developer Intern",
    company: "EDM Company · Beirut, Lebanon",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Developed and customized Odoo CRM modules supporting client relationship management workflows.",
      "Built a real estate management module with property listings, offer handling, and role-based access control.",
      "Collaborated with senior developers to translate business requirements into functional solutions.",
      "Tested, debugged, and documented CRM features to ensure reliability in production.",
    ],
  },
  {
    role: "Web Data Analyst",
    company: "Oktamam · Istanbul, Turkey (Hybrid)",
    period: "Jan 2024 – Jan 2025",
    bullets: [
      "Analyzed and structured web data while maintaining accuracy and consistency across digital platforms.",
      "Applied analytical skills to support reporting and data-driven decision making.",
      "Worked independently and collaboratively in a hybrid environment across multiple projects.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering – Computer Engineering",
    school: "Altınbaş University · Istanbul, Turkey",
    period: "Oct 2022 – Jul 2026",
    gpa: "3.3 / 4.0",
  },
];
