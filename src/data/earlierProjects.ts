export interface EarlierProject {
  id: string;
  badge: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
}

export const earlierProjects: EarlierProject[] = [
  {
    id: "earlier-messaging-app",
    badge: "Learning Project",
    title: "Real-Time Messaging App",
    description:
      "Full-stack real-time chat application built with Node.js, Socket.io, Express, MongoDB, and JWT cookie authentication.",
    techStack: [
      "Node.js",
      "Express.js",
      "Socket.io",
      "MongoDB",
      "React.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "JWT",
    ],
    githubUrl: "https://github.com/anshrajtec108/Messaging-Webapp",
  },
  {
    id: "earlier-stemhub",
    badge: "Learning Project",
    title: "Video Streaming Web App — StemHub",
    description:
      "YouTube-style video streaming platform featuring Cloudinary media storage, MongoDB aggregation pipelines, and JWT cookie auth.",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "React.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "JWT",
    ],
    githubUrl: "https://github.com/anshrajtec108/StemHub-Videos",
  },
  {
    id: "earlier-ecommerce",
    badge: "Freelance (Cybersecurity)",
    title: "Secure E-commerce Web Application",
    description:
      "Built for a Master's student specializing in Cybersecurity. Features MFA, AES-256 encryption, OWASP Top 10 protections (SQLi/XSS), and Dockerized deployment.",
    techStack: ["Node.js", "Express.js", "MongoDB", "MySQL", "Docker", "MFA", "AES-256"],
    githubUrl: "https://github.com/anshrajtec108/Ecommerce-s-freelance-project-",
  },
  {
    id: "earlier-voting",
    badge: "Freelance (Academic)",
    title: "Secure Voting App",
    description:
      "Built for a Master's student in Computer Science. Full-stack encrypted voting platform designed for data integrity and transparent election result reporting.",
    techStack: ["Node.js", "Express.js", "MongoDB", "React.js", "Encryption"],
    githubUrl: "https://github.com/anshrajtec108/secure-voting-system",
  },
];
