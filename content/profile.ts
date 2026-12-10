import type {
  EducationEntry,
  ExperienceEntry,
  SkillGroup,
} from "./types";

export const profile = {
  name: "Muhammad Azka Hafizh",
  shortName: "Azka Hafizh",
  role: "Computing student · software builder",
  location: "Bekasi, Indonesia",
  email: "hafizhziyad@gmail.com",
  availability: "Open to internships and freelance work",
  intro:
    "I'm a computing student at President University, building software across AI automation, game development, and creative technology. I care about systems that are easy to inspect and honest about their limits.",
  about: [
    "I study Informatics at President University and build across software, AI tooling, games, and creative technology. My projects tend to sit where a clear interface meets a defensible implementation.",
    "That ranges from a two-wave Roblox survival prototype and a local-first agent workspace to a full-stack printing system and a native Android canteen app. I care about readable systems, real evidence, and shipping the unglamorous parts.",
  ],
  focus: ["AI automation", "Game systems", "Creative tooling"],
  links: {
    github: "https://github.com/zkafizh",
    linkedin: "https://www.linkedin.com/in/zkafizh/",
    instagram: "https://instagram.com/zkafizh",
  },
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Java", "Kotlin", "PHP", "Luau", "Python", "SQL"],
    },
    {
      label: "Web & systems",
      items: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "MySQL", "SQLite"],
    },
    {
      label: "Creative & game",
      items: ["Remotion", "FFmpeg", "Roblox Studio", "Rojo", "Blender", "UPBGE"],
    },
    {
      label: "Version control & AI tooling",
      items: ["Git & GitHub", "Vercel", "XAMPP", "OMP", "DSH", "MCP"],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      institution: "President University",
      program: "Sarjana Komputer (S.Kom.) — Informatics",
      period: "Sep 2025 — Present",
      location: "Bekasi, West Java",
      detail:
        "Coursework in software development, data structures, algorithms, and web technologies.",
    },
    {
      institution: "MAS Darunnajah",
      program: "High School Diploma",
      period: "Jun 2021 — Jun 2024",
      location: "South Jakarta, Indonesia",
    },
  ] satisfies EducationEntry[],
  experience: [
    {
      organization: "Zahirul Ma'ala",
      role: "Entrepreneurship Member",
      period: "2025 — 2026",
      location: "President University",
      detail:
        "Cabinet role in the Entrepreneurship division. Documented on the credentials page.",
    },
    {
      organization: "Muharram Fest 2026",
      role: "Sponsorship Division",
      period: "2026",
      location: "President University",
      detail:
        "Supported sponsorship outreach for the Muharram Fest 2026 event organized by Zahirul Ma'ala.",
    },
    {
      organization: "Insightful Journey",
      role: "PIC of Fundraising",
      period: "14 Mar 2026",
      location: "Institut Pertanian Bogor, Cikarang",
      detail:
        "Fundraising lead for the Insightful Journey event, recognized by Zahirul Ma'ala.",
    },
    {
      organization: "IMPHNEN",
      role: "Official Community Member",
      period: "Joined Nov 2026",
      location: "Online community",
      detail:
        "Community member of IMPHNEN. Membership only — not a programming qualification.",
    },
    {
      organization: "Darul Ma'rifah Islamic Boarding School",
      role: "Teacher — Devotion",
      period: "Jul 2024 — May 2025",
      location: "Sawangan, Depok City",
      detail:
        "Taught Islamic lessons and general education subjects during a year of service.",
    },
  ] satisfies ExperienceEntry[],
};
