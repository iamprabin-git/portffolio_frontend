export type SocialLink = {
  label: string;
  url: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string;
  link: string;
  imageUrl?: string;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  coverImageUrl?: string;
  images?: string[];
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  approved: boolean;
};

export type Review = {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
  approved: boolean;
};

export type Profile = {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  logoUrl?: string;
  iconUrl?: string;
  heroImageUrl?: string;
  /** Primary image for About section cards/pages. */
  aboutImageUrl?: string;
  /** Additional gallery images shown in About section/page. */
  aboutImages?: string[];
  /** Longer “About me” copy (hero uses `bio` for short tagline). */
  aboutText?: string;
  /** PDF or file URL for “Download CV”. */
  cvUrl?: string;
  /** Full WhatsApp link, e.g. https://wa.me/977XXXXXXXXX */
  whatsappUrl?: string;
};

export type ExperienceItem = {
  id: string;
  year: string;
  title: string;
  company: string;
  description: string;
};

export type SkillItem = {
  id: string;
  name: string;
  /** 0–100 */
  percent: number;
};

export type ServiceHighlight = {
  id: string;
  title: string;
  description: string;
};

export type Sponsor = {
  id: string;
  name: string;
  url?: string;
  logoUrl?: string;
};

export type CrmRecord = {
  id: string;
  leadName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  stage: "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  priority: "low" | "medium" | "high";
  estimatedValue: number;
  owner: string;
  nextFollowUp: string;
  lastContactedAt: string;
  tags: string;
  notes: string;
};

export type SiteContent = {
  profile: Profile;
  socialLinks: SocialLink[];
  projects: Project[];
  blogs: BlogPost[];
  experiences: ExperienceItem[];
  skills: SkillItem[];
  services: ServiceHighlight[];
  sponsors: Sponsor[];
  crmRecords: CrmRecord[];
  reviews: Review[];
  inquiries: Inquiry[];
};
