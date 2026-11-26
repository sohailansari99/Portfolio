export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  period: string;
  github?: string;
  demo?: string;
  image?: string;
  overview: string;
  features: string[];
  stack: string[];
  architecture: {
    nodes: string[];
    description: string;
  };
  deployment: string;
  challenges: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  details?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  link?: string; // credential URL (e.g., CertMetrics)
}

const socials = {
  leetcode: "https://leetcode.com/u/SohailAnsari09/",
  hackerrank: "https://www.hackerrank.com/profile/sohailjustin40",
};

export const portfolioData = {
  name: "Sohail Ansari",
  title: "Full Stack Developer (MERN) & DevOps Engineer",
  email: "sohailjustin40@gmail.com",
  location: "Punjab, India",
  github: "https://github.com/sohailansari99",
  linkedin: "https://www.linkedin.com/in/sohailansari0/",
  resumeUrl: "/resume.pdf",
  socials,
  hero: {
    headline: "Full stack engineering, from first commit to production.",
    subheadline: "Full Stack (MERN) & DevOps Engineer. I build and deploy web applications with React, Node.js, Express and MongoDB, with Docker, Git workflows and cloud deployment behind them.",
    facts: [
      { label: "Location", value: "Punjab, India" },
      { label: "Education", value: "B.Tech CSE, Lovely Professional University" },
      { label: "DSA", value: "170+ LeetCode", link: socials.leetcode }
    ]
  },
  about: {
    text: "I am a Computer Science undergraduate at Lovely Professional University. I focus on building MERN applications with JWT authentication, Socket.io real-time features, and AI API integration. I care about how applications run in production and take an engineered approach to deployment. With a strong foundation in Data Structures and Algorithms, I aim to build reliable and scalable web solutions.",
    stats: [
      { label: "LeetCode Solved", value: 170, suffix: "+" },
      { label: "Projects Deployed", value: 2 },
      { label: "Certifications", value: 3 },
      { label: "Current CGPA", value: 7.73 }
    ]
  },
  skills: [
    { category: "Languages", skills: ["C", "C++", "Java", "JavaScript", "SQL"] },
    { category: "Frontend", skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
    { category: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Socket.io", "Nodemailer", "Cron Jobs"] },
    { category: "Databases", skills: ["MongoDB", "Mongoose", "PostgreSQL", "MySQL"] },
    { category: "DevOps & Cloud", skills: ["Docker (basic)", "Git", "GitHub", "Render", "Oracle Cloud Infrastructure (OCI)"] },
    { category: "Tools", skills: ["Postman", "VS Code"] },
    { category: "Core", skills: ["Data Structures & Algorithms", "OOP", "CRUD", "Full Stack Development"] }
  ] as SkillCategory[],
  projects: [
    {
      slug: "ecommerce-platform",
      title: "E-commerce Platform",
      description: "Full-stack stationery e-commerce app with category browsing and user reviews.",
      tags: ["Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
      year: "2026",
      period: "May 2026 – Aug 2026",
      github: "https://github.com/sohailansari99", // Placeholder
      demo: "https://render.com", // Placeholder
      overview: "A comprehensive stationery e-commerce application featuring category browsing, bestseller listings, product filtering, user accounts, and customer reviews.",
      features: [
        "6 RESTful API modules (products, users, cart, orders, categories, reviews)",
        "Secure authentication using JWT and bcrypt password hashing",
        "Token-based access control for protected routes",
        "Advanced MongoDB aggregation pipelines for filtering and bestsellers"
      ],
      stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
      architecture: {
        nodes: ["Client", "Express API", "MongoDB"],
        description: "Standard MERN architecture with a focus on modular API design and secure authentication."
      },
      deployment: "Deployed to production on Render with environment-based configuration.",
      challenges: "Implementing complex aggregation pipelines for real-time bestseller calculation while maintaining API performance."
    },
    {
      slug: "ai-productivity-platform",
      title: "AI Productivity Platform",
      description: "AI task manager with intelligent suggestions and real-time updates.",
      tags: ["Node.js", "Socket.io", "Nodemailer", "OpenRouter AI"],
      year: "2026",
      period: "Feb 2026 – Jul 2026",
      github: "https://github.com/sohailansari99", // Placeholder
      demo: "https://render.com", // Placeholder
      overview: "An AI-powered task management platform that helps users create, categorize, and prioritize tasks using intelligent suggestions.",
      features: [
        "Intelligent task categorization and prioritization via OpenRouter AI integration",
        "Real-time task updates using Socket.io",
        "Automated email reminders via Cron Jobs and Nodemailer",
        "Dynamic task tracking and status management"
      ],
      stack: ["Node.js", "Socket.io", "Nodemailer", "OpenRouter AI", "Express.js", "MongoDB"],
      architecture: {
        nodes: ["Client", "Express API", "Socket.io", "Cron Scheduler", "Nodemailer", "OpenRouter"],
        description: "Real-time architecture with background workers for notifications and AI processing."
      },
      deployment: "Deployed to production on Render with scheduled background workers.",
      challenges: "Managing real-time state synchronization across multiple clients while handling intermittent AI API responses."
    }
  ] as Project[],
  experience: [
    {
      role: "AI-Driven MERN Stack Bootcamp with DevOps",
      company: "Lovely Professional University",
      period: "Jun 2026 – Jul 2026",
      details: [
        "Built full-stack applications with MongoDB, Express.js, React.js and Node.js",
        "Covered REST APIs, authentication, CRUD operations and database integration",
        "Used Git/GitHub for version control and built foundational DevOps skills in Docker"
      ]
    }
  ] as Experience[],
  education: [
    {
      degree: "B.Tech, Computer Science and Engineering",
      institution: "Lovely Professional University",
      period: "Aug 2024 – Present",
      grade: "7.73 CGPA"
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Hare Ram Cum Inter College",
      period: "2021 – 2023",
      grade: "72%"
    }
  ] as Education[],
  certifications: [
    { title: "Oracle Data Platform Certified Foundations Associate", issuer: "Oracle", date: "Sep 2026", link: "https://www.credly.com/badges/xyz" },
    { title: "Oracle Cloud Infrastructure Certified AI Foundations Associate", issuer: "Oracle", date: "Sep 2026", link: "https://www.credly.com/badges/abc" },
    { title: "Database Management System", issuer: "Infosys", date: "Apr 2026" }
  ] as Certification[],
  achievements: [
    { label: "170+ LeetCode problems solved with multiple badges", link: socials.leetcode },
    { label: "HackerRank 3-star badges in Problem Solving, C++ and Java", link: socials.hackerrank },
    { label: "Qualified for round 2, Adobe University Level Hackathon" }
  ]
};
