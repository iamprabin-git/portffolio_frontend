import { SiteContent } from "@/lib/types";

export const defaultSiteContent: SiteContent = {
  profile: {
    name: "Your Name",
    title: "Web Developer & Designer",
    bio: "I build elegant, responsive websites and striking visuals that leave a lasting impact. Let's turn your ideas into reality!",
    location: "Your City, Country",
    email: "you@example.com",
    phone: "+1 000 000 0000",
    logoUrl: "",
    iconUrl: "",
    heroImageUrl: "",
    aboutImageUrl: "",
    aboutImages: [],
    aboutText:
      "Hello! I'm a passionate developer and designer with a focus on modern, user-friendly experiences. My goal is to bridge design and functionality, bringing digital visions to life through responsive development and compelling visuals.",
    cvUrl: "",
    whatsappUrl: "",
  },
  socialLinks: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ],
  projects: [
    {
      id: "project-1",
      title: "Portfolio Platform",
      description: "A modern personal portfolio with admin management.",
      techStack: "Next.js, TypeScript, Tailwind",
      link: "https://example.com",
      imageUrl: "",
    },
  ],
  blogs: [
    {
      id: "blog-1",
      title: "How I Build Scalable UIs",
      excerpt: "A practical guide to component architecture and performance.",
      content: "Write your full blog content here from admin panel.",
      publishedAt: "2026-04-01",
      coverImageUrl: "",
      images: [],
    },
  ],
  experiences: [
    {
      id: "exp-1",
      year: "2025",
      title: "Backend Developer",
      company: "Freelance",
      description: "Built APIs and websites for clients using modern stacks.",
    },
    {
      id: "exp-2",
      year: "2024",
      title: "Frontend Developer",
      company: "Freelance",
      description: "Delivered responsive UIs with Next.js and Tailwind CSS.",
    },
  ],
  skills: [
    { id: "sk-1", name: "HTML / CSS / JS", percent: 90 },
    { id: "sk-2", name: "React / Next.js", percent: 80 },
    { id: "sk-3", name: "UI / UX", percent: 75 },
    { id: "sk-4", name: "Node.js", percent: 70 },
  ],
  services: [
    {
      id: "svc-1",
      title: "Web Development",
      description: "Responsive websites with performance and design in mind.",
    },
    {
      id: "svc-2",
      title: "UI / UX Design",
      description: "Intuitive and modern interfaces for web and mobile apps.",
    },
    {
      id: "svc-3",
      title: "Consulting",
      description: "Architecture, code reviews, and product direction.",
    },
  ],
  sponsors: [
    { id: "sp-1", name: "Example Partner", url: "https://example.com", logoUrl: "" },
    { id: "sp-2", name: "Open Source Collective", url: "https://opencollective.com", logoUrl: "" },
  ],
  crmRecords: [],
  reviews: [],
  inquiries: [],
};
