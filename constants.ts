import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Raj Dhaki",
  role: "Full Stack Developer",
  tagline: "Building scalable web applications with modern technologies.",
  email: "raj.dhaki@example.com",
  location: "India",
  avatarUrl: "https://picsum.photos/400/400", // Replace with actual avatar
  about: `I am a passionate Full Stack Developer with a knack for building efficient, scalable, and user-friendly web applications. With expertise in the React ecosystem, Node.js, and modern CSS frameworks, I transform complex requirements into polished digital solutions. I love exploring new technologies like AI integration and cloud architecture to stay ahead of the curve.`,
  socials: [
    { platform: "GitHub", url: "https://github.com/rajdhaki", icon: "Github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/rajdhaki", icon: "Linkedin" },
    { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
  ],
  skills: [
    {
      category: "Frontend",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux", "Framer Motion"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs"]
    },
    {
      category: "Tools & Cloud",
      skills: ["Git", "Docker", "AWS", "Vercel", "Firebase", "Jest"]
    }
  ],
  experience: [
    {
      id: "exp1",
      company: "Tech Solutions Inc.",
      role: "Senior Frontend Engineer",
      period: "2022 - Present",
      description: [
        "Led the migration of a legacy monolithic app to a micro-frontend architecture using React and Webpack Module Federation.",
        "Improved site performance by 40% through code splitting, lazy loading, and image optimization.",
        "Mentored junior developers and established code quality standards."
      ]
    },
    {
      id: "exp2",
      company: "Creative Web Studio",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: [
        "Developed and maintained multiple client e-commerce platforms using the MERN stack.",
        "Integrated payment gateways (Stripe, Razorpay) and managed third-party API integrations.",
        "Collaborated with UI/UX designers to implement responsive, pixel-perfect interfaces."
      ]
    }
  ],
  projects: [
    {
      id: "proj1",
      title: "E-Commerce Dashboard",
      description: "A comprehensive analytics dashboard for online retailers, featuring real-time data visualization and inventory management.",
      techStack: ["React", "TypeScript", "D3.js", "Tailwind"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rajdhaki/portfolio",
      imageUrl: "https://picsum.photos/seed/proj1/600/400"
    },
    {
      id: "proj2",
      title: "AI Content Generator",
      description: "A SaaS application leveraging the Gemini API to help users generate blog posts and marketing copy instantly.",
      techStack: ["Next.js", "Gemini API", "PostgreSQL", "Stripe"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rajdhaki/portfolio",
      imageUrl: "https://picsum.photos/seed/proj2/600/400"
    },
    {
      id: "proj3",
      title: "Task Master",
      description: "A collaborative project management tool with drag-and-drop Kanban boards and team chat functionality.",
      techStack: ["Vue.js", "Firebase", "Pinia"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rajdhaki/portfolio",
      imageUrl: "https://picsum.photos/seed/proj3/600/400"
    }
  ]
};

export const NAVIGATION_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];