import { PortfolioData } from '../types';

export const seedData: PortfolioData = {
  profile: {
    name: "Ansh Raj",
    headline: "Backend Engineering · Distributed Systems · AI Engineering",
    summary: "I am a backend-focused developer building APIs, data-driven applications, and fault-tolerant systems—while deepening my understanding of distributed systems, concurrency, and applied AI engineering.",
    location: "Mysuru, Karnataka, India",
    email: "anshraj108.er@gmail.com",
    phone: "+91 8618009739",
    linkedin: "https://www.linkedin.com/in/anshraj108/",
    github: "https://github.com/anshrajtec108",
    profilePhotoUrl: `${import.meta.env.BASE_URL}ansh-raj.jpg`,
    resumeUrl: "#",
  },
  skills: [
    {
      id: "s1",
      category: "Frontend (Foundational)",
      name: "React.js",
      linkedProjectIds: ["earlier-messaging-app", "earlier-stemhub", "earlier-voting"],
      linkedProofIds: [],
      notes: "Extensive experience building responsive, complex SPAs using hooks, context, and custom state management."
    },
    {
      id: "s2",
      category: "Frontend (Foundational)",
      name: "Tailwind CSS",
      linkedProjectIds: ["earlier-messaging-app", "earlier-stemhub"],
      linkedProofIds: [],
      notes: "Fluent in utility-first CSS for rapid, scalable UI development and design system implementation."
    },
    {
      id: "s3",
      category: "Backend & Data",
      name: "Node.js",
      linkedProjectIds: [
        "p5",
        "p4",
        "earlier-messaging-app",
        "earlier-stemhub",
        "earlier-ecommerce",
        "earlier-voting",
      ],
      linkedProofIds: ["prf2"],
      notes: "Architecting RESTful APIs, middleware pipelines, and secure authentication flows."
    },
    {
      id: "s13",
      category: "Backend & Data",
      name: "PostgreSQL",
      linkedProjectIds: ["p4", "p5"],
      linkedProofIds: [],
      notes: "Applied in APEXMATCH for transactional seat booking, wallet updates, and row-level locking."
    },
    {
      id: "s4",
      category: "Backend & Data",
      name: "MongoDB",
      linkedProjectIds: [
        "earlier-messaging-app",
        "earlier-stemhub",
        "earlier-ecommerce",
        "earlier-voting",
      ],
      linkedProofIds: [],
      notes: "Designing NoSQL schemas, writing aggregation pipelines, and indexing for performance."
    },
    {
      id: "s5",
      category: "Tools & DevOps",
      name: "Git & GitHub",
      linkedProjectIds: [
        "p4",
        "p5",
        "earlier-messaging-app",
        "earlier-stemhub",
        "earlier-ecommerce",
        "earlier-voting",
      ],
      linkedProofIds: [],
      notes: "Version control, branching strategies, and collaborative workflow management."
    },
    {
      id: "s6",
      category: "Tools & DevOps",
      name: "Docker",
      linkedProjectIds: ["p5", "earlier-ecommerce"],
      linkedProofIds: [],
      notes: "Containerizing applications for consistent development and deployment environments."
    },
    {
      id: "s7",
      category: "Currently Learning",
      name: "System Design",
      linkedProjectIds: [],
      linkedProofIds: [],
      notes: "Currently studying distributed systems, caching strategies, and microservices architecture."
    },
    {
      id: "s8",
      category: "Currently Learning",
      name: "Python",
      linkedProjectIds: [],
      linkedProofIds: [],
      notes: "Learning Python as a foundation for backend automation and future AI engineering work."
    },
    {
      id: "s9",
      category: "Currently Learning",
      name: "FastAPI",
      linkedProjectIds: [],
      linkedProofIds: [],
      notes: "Exploring Python API development; not presented as an implemented portfolio project."
    },
    {
      id: "s10",
      category: "Backend & Data",
      name: "Redis",
      linkedProjectIds: ["p5", "p4"],
      linkedProofIds: [],
      notes: "Used as a 15-minute hot window in the distributed delayed-execution engine and an optional health check in APEXMATCH."
    },
    {
      id: "s11",
      category: "Backend & Data",
      name: "RabbitMQ",
      linkedProjectIds: ["p5"],
      linkedProofIds: [],
      notes: "Used as the durable dispatch queue in the distributed delayed-execution engine."
    },
    {
      id: "s12",
      category: "Currently Learning",
      name: "AI Engineering (LLMs, RAG)",
      linkedProjectIds: [],
      linkedProofIds: [],
      notes: "An area of active learning after building a strong backend engineering foundation."
    },
    {
      id: "s14",
      category: "Backend & Data",
      name: "Express.js",
      linkedProjectIds: [
        "p5",
        "p4",
        "earlier-messaging-app",
        "earlier-stemhub",
        "earlier-ecommerce",
        "earlier-voting",
      ],
      linkedProofIds: [],
      notes: "Implemented REST endpoints and task ingestion using Express.js."
    },
    {
      id: "s16",
      category: "Backend & Data",
      name: "Lua",
      linkedProjectIds: ["p5"],
      linkedProofIds: [],
      notes: "Used atomic Redis Lua scripts to claim due jobs without duplicate dispatch."
    },
    {
      id: "s17",
      category: "Backend & Data",
      name: "Zod",
      linkedProjectIds: ["p5"],
      linkedProofIds: [],
      notes: "Validated incoming task payloads at the API boundary."
    },
    {
      id: "s18",
      category: "Backend & Data",
      name: "Pino",
      linkedProjectIds: ["p5"],
      linkedProofIds: [],
      notes: "Added structured application logging for the API and worker."
    },
    {
      id: "s19",
      category: "Backend & Data",
      name: "REST APIs",
      linkedProjectIds: ["p5", "p4"],
      linkedProofIds: [],
      notes: "Designed task-ingestion and status endpoints for the delayed-execution engine."
    },
    {
      id: "s20",
      category: "Backend & Data",
      name: "JWT",
      linkedProjectIds: ["p4", "earlier-messaging-app", "earlier-stemhub"],
      linkedProofIds: [],
      notes: "Used for authentication in APEXMATCH and the earlier messaging and video applications."
    },
    {
      id: "s21",
      category: "Backend & Data",
      name: "MySQL",
      linkedProjectIds: ["earlier-ecommerce"],
      linkedProofIds: [],
      notes: "Used alongside MongoDB in the cybersecurity-focused freelance e-commerce application."
    },
    {
      id: "s22",
      category: "Backend & Data",
      name: "Socket.io",
      linkedProjectIds: ["earlier-messaging-app"],
      linkedProofIds: [],
      notes: "Powered real-time messaging in the earlier full-stack chat application."
    },
    {
      id: "s23",
      category: "Frontend (Foundational)",
      name: "Redux Toolkit",
      linkedProjectIds: ["earlier-messaging-app", "earlier-stemhub"],
      linkedProofIds: [],
      notes: "Managed application state in the earlier messaging and video applications."
    }
  ],
  projects: [
    {
      id: "p5",
      title: "Distributed Delayed-Execution Engine",
      slug: "distributed-delayed-execution-engine",
      shortDescription: "Fault-tolerant distributed job scheduler and webhook execution engine built with Node.js, PostgreSQL, Redis (ZSET + Lua), and RabbitMQ.",
      longOverview: "A fault-tolerant distributed scheduler that persists tasks in PostgreSQL, stages near-term jobs in Redis, and dispatches due work through RabbitMQ to standalone workers.",
      problem: "A basic polling loop can lose work during server restarts, overload PostgreSQL, double-execute jobs across instances, and let slow webhooks block scheduling.",
      solution: "PostgreSQL remains the durable source of truth, Redis provides a 15-minute ZSET hot window, an atomic Lua claim script prevents duplicate dispatch, and RabbitMQ separates scheduling from webhook delivery.",
      techStack: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Lua Scripts", "RabbitMQ", "Docker", "Zod", "Pino"],
      keyFeatures: [
        "Durable task ingestion with PostgreSQL as the source of truth",
        "Redis ZSET fast path for jobs scheduled within the next 15 minutes",
        "Atomic Lua claiming to prevent duplicate dispatch across schedulers",
        "Durable RabbitMQ queue and standalone worker with prefetch(1)",
        "Idempotent task creation and exponential retry backoff"
      ],
      securityFeatures: [],
      screenshotUrls: [
        `${import.meta.env.BASE_URL}projects/01-architecture.png.jpg`,
        `${import.meta.env.BASE_URL}projects/02-crud-vs-production.png.jpg`,
        `${import.meta.env.BASE_URL}projects/03-fast-path-flow.png.jpg`,
        `${import.meta.env.BASE_URL}projects/04-idempotency-protection.png.jpg`,
        `${import.meta.env.BASE_URL}projects/05-load-and-resilience.png.jpg`
      ],
      challenges: "Reducing live job latency while preserving durable writes, safe retries, and predictable behavior during infrastructure outages.",
      learnings: "Keep PostgreSQL authoritative, treat Redis as a disposable hot window, use atomic claims for concurrency safety, and decouple scheduling from delivery with a durable queue.",
      thumbnailUrl: `${import.meta.env.BASE_URL}projects/01-architecture.png.jpg`,
      featured: true,
      githubUrl: "https://github.com/anshrajtec108/distributed-delayed-execution-engine",
      architectureImageUrl: `${import.meta.env.BASE_URL}projects/01-architecture.png.jpg`
    },
    {
      id: "p4",
      title: "APEXMATCH",
      slug: "apexmatch",
      shortDescription: "Ticket-booking backend built with Node.js, Express, and PostgreSQL.",
      longOverview: "APEXMATCH is a ticket-booking backend that coordinates seat availability, bookings, and wallet transactions through a PostgreSQL-backed API. Its focus is keeping related booking and payment state consistent when requests compete for the same seat.",
      problem: "Concurrent booking requests must not sell the same seat twice or debit a wallet without creating the matching booking.",
      solution: "The booking flow uses PostgreSQL transactions and row-level locks to coordinate seat and wallet updates. The database is the source of truth for the booking operation.",
      techStack: ["Node.js", "Express", "PostgreSQL", "JWT", "Redis (optional health check)"],
      keyFeatures: [
        "JWT authentication and role-protected admin APIs",
        "Atomic seat booking and wallet debit in PostgreSQL transactions with row locks",
        "Request auditing and booking metrics",
        "A 100-request concurrency test",
        "Optional Redis health check"
      ],
      securityFeatures: [
        "JWT authentication",
        "Role checks for administrative APIs"
      ],
      screenshotUrls: [],
      challenges: "Keeping seat state, wallet balances, ledger entries, and booking records consistent within one transaction.",
      learnings: "The booking flow reinforced how database transaction boundaries and row-level locks can protect shared state under concurrent requests.",
      thumbnailUrl: `${import.meta.env.BASE_URL}projects/ApexMatch-Architectural.png`,
      featured: true,
      githubUrl: "https://lnkd.in/gP3pKuxR",
      architectureImageUrl: `${import.meta.env.BASE_URL}projects/ApexMatch-Architectural.png`,
      technicalDecisions: [
        {
          title: "PostgreSQL transactions",
          detail: "Seat, wallet, ledger, and booking changes are grouped so the operation commits together or rolls back together."
        },
        {
          title: "Row-level locking",
          detail: "The booking flow locks the rows it needs to update, preventing conflicting requests from booking the same seat."
        },
        {
          title: "Redis is optional and limited",
          detail: "Redis is used only for an optional health check; Redis idempotency is not implemented."
        }
      ],
      futureImprovements: [
        "Add Redis-backed idempotency for retry-safe booking requests.",
        "Consider RabbitMQ for asynchronous workflows if the system needs them."
      ]
    },
  ],
  certifications: [
    {
      id: "c1",
      slug: "javascript-hackerrank",
      title: "JavaScript",
      issuer: "HackerRank",
      shortDescription: "Verified problem-solving and core JavaScript certification.",
      fullImageUrl: `${import.meta.env.BASE_URL}proofs/javascript_basic%20certificate.pdf`,
      proofUrl: `${import.meta.env.BASE_URL}proofs/javascript_basic%20certificate.pdf`,
      whatLearned: "Verified problem-solving and core JavaScript certification.",
      skillsGained: ["JavaScript"],
      application: "Apply core JavaScript concepts when solving programming problems and building applications.",
      relatedProblems: [],
      relatedProjectIds: [],
      futureLearningPlan: "Continue strengthening JavaScript fundamentals through practical project work."
    }
  ],
  proofs: [
    {
      id: "prf2",
      title: "JWT Authentication Implementation",
      slug: "jwt-auth-implementation",
      type: "code",
      shortDescription: "Core snippet demonstrating secure JWT generation and validation.",
      description: "This code snippet shows how I implement JWT authentication securely in Node.js, emphasizing HTTP-only cookies and proper secret management.",
      codeLanguage: "typescript",
      codeSnippet: `import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

export const generateToken = (userId: string): string => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET!, {
    expiresIn: '15m'
  });
};

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.jwt;
  
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};`,
      tags: ["Security", "Node.js", "JWT", "Backend"],
      date: "2023-11",
      linkedProjectIds: ["p4"]
    },
    {
      id: "prf3",
      title: "Microservices Architecture Diagram",
      slug: "microservices-architecture-diagram",
      type: "document",
      shortDescription: "High-level MVC and microservices architecture blueprint.",
      description: "A comprehensive diagram illustrating the transition from a monolithic MVC architecture to a scalable microservices approach, focusing on independent deployability and robust service communication.",
      imageUrl: `${import.meta.env.BASE_URL}proofs/mvc-diagram.png`,
      documentUrl: "#",
      tags: ["Architecture", "System Design", "Docker"],
      date: "2024-02",
      linkedProjectIds: []
    }
  ],
  engineeringNotes: [
    {
      id: "en3",
      slug: "apexmatch-atomic-booking",
      title: "APEXMATCH: Atomic ticket booking",
      summary: "Keeping seat, wallet, and booking state consistent when requests compete for a ticket.",
      highlight: "A seat must not be sold twice, and a wallet debit must not be separated from its booking.",
      tags: ["Backend", "PostgreSQL", "Concurrency"],
      thoughtProcess: "A booking is a multi-record operation: the seat changes state, the wallet is debited, a wallet transaction is recorded, and the booking is created. If one of these writes succeeds while another fails, the stored state becomes inconsistent.",
      approaches: [
        {
          id: "apex-row-locking",
          title: "Transaction with row-level locks",
          description: "Lock the relevant seat and wallet rows while validating and applying the booking changes.",
          pros: ["Coordinates competing updates at the database boundary", "Keeps related writes within one commit or rollback"],
          cons: ["Locks can increase contention when many requests target the same rows"]
        }
      ],
      finalApproach: "APEXMATCH groups seat booking and wallet debit in a PostgreSQL transaction and uses row locks to protect the rows involved. The flow commits all related changes together or rolls them back together.",
      tradeoffs: "Database locking keeps the consistency rule close to the data, while requests competing for the same seat may wait. The project includes a 100-request concurrency test but does not claim a throughput benchmark.",
      architectureNotes: "The API request passes through authentication, security headers, request auditing, validation, and business logic. PostgreSQL stores the booking state. Redis is optional for a health check only.",
      realWorldApplicability: "The same transaction-boundary reasoning applies to inventory reservation, wallet transfers, and other workflows that update multiple related records.",
      conclusion: "A clear transaction boundary and database-level locking provide a concrete consistency guarantee for this booking flow.",
      visible: true,
      order: 0,
      problem: "Concurrent booking requests must not sell the same seat twice or debit a wallet without creating the matching booking.",
      technicalApproach: "Use a PostgreSQL transaction and row-level locks for the seat and wallet rows involved in the booking.",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
      implementationDetails: "The operation validates and locks the relevant rows, debits the wallet, records the wallet transaction, creates the booking, and updates the seat before committing. Failures roll back the transaction.",
      whatILearned: "I learned to treat booking, wallet, and seat updates as one consistency boundary rather than a sequence of independent writes.",
      imageUrl: `${import.meta.env.BASE_URL}projects/ApexMatch-Architectural.png`
    }
  ]
};