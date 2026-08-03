export const profile = {
  name: "Yashvi Gangani",
  tagline: "Full-Stack Developer (MERN) | Software Engineer",
  bio: "I am a passionate Full-Stack Developer with hands-on experience building scalable web applications using the MERN stack. I enjoy transforming real-world problems into practical software solutions while continuously improving my knowledge of data structures, algorithms, and system design. Alongside web development, I actively solve coding problems in C++ and work on projects involving real-time collaboration, AI-powered tools, and backend system design. My goal is to build impactful software and grow as a Software Engineer at a leading technology company.",
  email: "yh.gangani12@gmail.com",
  phone: "",
  location: "Gujarat, India",
  github: "https://github.com/yashvi-gangani",
  linkedin: "https://linkedin.com/in/yashvi-gangani",
  resumeLink: "/resume.pdf",
  photoSrc: "/profile.jpeg",
  statusBadges: [
    "🚀 Open to Software Engineering Opportunities",
    "💻 Building Scalable Full-Stack Applications",
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: ["React", "JavaScript", "HTML/CSS", "Responsive Design", "Redux"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose"],
  },
  {
    category: "Tools & Integrations",
    items: ["Git & GitHub", "Razorpay", "Cloudinary", "Nodemailer", "QR Code / PDFKit", "Docker"],
  },
  {
    category: "Core CS / Problem Solving",
    items: ["C++", "Data Structures & Algorithms", "System Design", "Machine Learning basics (Scikit-learn, Pandas, NumPy)"],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  highlight?: string;
}

export const projects: Project[] = [
  {
    title: "API Gateway with Rate Limiting",
    description:
      "A distributed API gateway implementing token bucket and sliding window rate-limiting algorithms from scratch, backed by Redis with atomic Lua scripts for correctness across multiple instances. Includes MongoDB-backed dynamic tiers/API keys, an admin API, and a live animated dashboard.",
    tech: ["Node.js", "TypeScript", "Redis", "MongoDB", "React", "Express"],
    github: "https://github.com/yashvi-gangani/rate-limiter",
    live: "https://rate-limiter-rosy.vercel.app/",
    highlight: "~200 req/sec sustained, p95 latency 57ms (load-tested with k6)",
  },
  {
    title: "Data Sentinel — Pipeline Health Monitor",
    description:
      "Catches data pipeline failures that don't throw errors: statistical drift detection using PSI (Population Stability Index), schema drift detection, and silent-failure volume anomaly detection via z-scores — all implemented from scratch.",
    tech: ["Node.js", "TypeScript", "MongoDB", "React", "Statistics"],
    github: "https://github.com/yashvi-gangani/data-sentinel",
    live: "https://data-sentinel-pi.vercel.app/",
    highlight: "Real statistical engine, no external ML libraries",
  },
  {
    title: "DevSphere — Code Impact Analyzer",
    description:
      "Parses a codebase's real import graph to answer 'what breaks if I change this file' via blast-radius analysis, detects circular dependencies, and flags code-ownership/bus-factor risk from commit history. Supports live analysis of any public GitHub repo.",
    tech: ["Node.js", "TypeScript", "GitHub API", "React", "Graph Algorithms"],
    github: "https://github.com/yashvi-gangani/devsphere",
    live: "https://devsphere-ai-vert.vercel.app/",
    highlight: "Real GitHub API integration, not just a demo dataset",
  },
  {
    title: "Incident Intelligence",
    description:
      "Groups noisy, differently-worded monitoring alerts into single incidents using TF-IDF + cosine similarity built from scratch, then investigates root cause by correlating against recent deploys and service dependency topology — not a language model guessing.",
    tech: ["Node.js", "TypeScript", "MongoDB", "React", "Applied NLP"],
    github: "https://github.com/yashvi-gangani/incident-intelligence",
    live: "https://incident-intel-eight.vercel.app/",
    highlight: "Real TF-IDF/cosine-similarity clustering engine",
  },
  {
    title: "Visitor Pass Management System",
    description:
      "Developed a secure visitor management system that digitizes the complete visitor registration and approval process. Supports role-based authentication, appointment scheduling, QR-code-based pass generation, automated email notifications, and visitor check-in/check-out tracking through an intuitive administrative dashboard.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "QR Code", "PDFKit", "Nodemailer"],
    github: "https://github.com/yashvi-gangani/visitor-mang-sytm",
    highlight: "End-to-end automated flow: QR pass generation, email notifications, and check-in/out tracking with zero manual paperwork",
  },
  {
    title: "ShopEase — E-Commerce Platform",
    description:
      "Built a full-stack e-commerce platform featuring secure user authentication, product browsing, shopping cart management, online payment integration with Razorpay, and image management using Cloudinary. Provides a seamless shopping experience with responsive design and efficient backend APIs.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Cloudinary"],
    github: "https://github.com/yashvi-gangani/e-commerce-website",
    highlight: "Full payment flow integrated end-to-end with Razorpay, including cart, checkout, and order confirmation",
  },
  {
    title: "Blogging Platform",
    description:
      "Designed and developed a blogging platform where users can register, publish, edit, and manage blog posts. Includes secure authentication, CRUD operations, user-specific content management, and a clean responsive interface for reading and creating articles.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    github: "https://github.com/yashvi-gangani/blog-site",
    highlight: "Full CRUD lifecycle with JWT-secured, user-scoped content — each user can only edit or delete their own posts",
  },
];

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  score?: string;
}

export const education: Education[] = [
  {
    degree: "B.Tech - Computer Science & Engineering",
    institution: "Indus University, Ahmedabad, Gujarat, India",
    duration: "2023 – 2027",
  },
];

export interface Internship {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export const internships: Internship[] = [
  {
    role: "Full Stack Development Intern",
    company: "Infotact Solutions",
    duration: "Jul 2026 – Present",
    points: [
      "Developed and maintained full-stack web applications using React.js, Node.js, Express.js, and MongoDB",
      "Built RESTful APIs, integrated backend services, and implemented secure authentication and authorization.",
      "Collaborated with the development team to optimize application performance, debug issues, and deliver new features",
    ],
  },
  {
    role: "Full Stack Development Intern",
    company: "Axlero",
    duration: "Jun 2026 – Present",
    points: [
      "Developed real-time collaboration features using the MERN stack and Socket.io for multi-user applications.",
      "Implemented secure authentication, RESTful APIs, and backend services while optimizing application performance.",
      "Worked collaboratively with the development team using Git and GitHub to deliver scalable software solutions.",
    ],
  },
  {
    role: "MERN Stack Development Intern",
    company: "Tutedude",
    duration: "Jan 2026 – Jun 2026",
    points: [
      "Developed full-stack web applications using the MERN stack",
      "Built RESTful APIs, integrated MongoDB databases, and implemented authentication using JWT",
      "Worked on responsive React interfaces and collaborated using Git and GitHub",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Corizo",
    duration: "Dec 2024",
    points: [
      "Worked on data preprocessing, visualization, and machine learning models",
      "Built classification models using Scikit-learn and evaluated their performance",
      "Gained practical experience with Python, Pandas, NumPy, and data analysis techniques",
    ],
  },
];

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export const certificates: Certificate[] = [
  {
    name: "MERN Full Stack Development",
    issuer: "Tutedude",
    date: "Jan 2026 – Jun 2026",
  },
  {
    name: "Data Science Internship Certificate",
    issuer: "Corizo",
    date: "Dec 2024",
  },
];
