export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // Lucide icon name mapping
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  tagline: string;
  about: string;
  email: string;
  location: string;
  avatarUrl: string;
  socials: SocialLink[];
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
}