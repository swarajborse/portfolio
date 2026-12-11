const projects = [
  {
    id: 1,
    slug: "throttlex-distributed-rate-limiter",
    title: "ThrottleX – Distributed API Rate Limiter",
    shortTitle: "ThrottleX",
    domain: "Distributed Systems",
    category: "distributed",
    role: "Backend Architect",
    status: "Open Source · Benchmarked",
    color: "#ff5a1f",
    featured: true,
    shortDescription:
      "Production-grade distributed API Rate Limiter with Token Bucket execution inside atomic Redis Lua scripts.",
    description:
      "Architected a production-grade distributed API Rate Limiter with configurable per-client REST APIs, using the Token Bucket algorithm and executing rate-limiting logic atomically inside Redis Lua scripts to eliminate race conditions under 1,000+ concurrent requests.",
    techStack: [
      "Java 17",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Lua",
      "Docker",
      "JUnit",
    ],
    tags: ["Distributed Systems", "Concurrency", "Redis Lua", "Performance"],
    github: "https://github.com/swarajborse/Api_Rate_Limiter",
    live: null,
    facts: [
      { value: "+93%", label: "Throughput (365 -> 705 req/sec)" },
      { value: "-52%", label: "Avg latency (255 -> 125 ms)" },
      { value: "260 ms", label: "P95 latency under 1,000+ reqs" },
    ],
    diagram: {
      caption:
        "Hybrid persistence: PostgreSQL holds per-client rules while atomic Redis Lua EVAL updates Token Bucket state in O(1).",
      nodes: [
        { id: "client", label: "CLIENT TRAFFIC", sub: "1,000+ concurrent reqs", x: 30, y: 175, kind: "io" },
        { id: "api", label: "SPRING BOOT API", sub: "Per-client REST rules", x: 275, y: 175, kind: "step" },
        { id: "lua", label: "REDIS LUA EVAL", sub: "Atomic Token Bucket", x: 525, y: 175, kind: "gate" },
        { id: "redis", label: "REDIS HASHES", sub: "O(1) mutable state", x: 775, y: 65, kind: "store" },
        { id: "pg", label: "POSTGRESQL", sub: "Client limit config", x: 775, y: 285, kind: "store" },
      ],
      edges: [
        ["client", "api"],
        ["api", "lua"],
        ["lua", "redis"],
        ["api", "pg"],
      ],
    },
    highlights: [
      "Architected a production-grade distributed API Rate Limiter with configurable per-client REST APIs using the Token Bucket algorithm.",
      "Executed rate-limiting logic atomically inside Redis Lua scripts to enforce per-client limits and eliminate race conditions under 1,000+ concurrent requests.",
      "Designed a hybrid persistence architecture storing client config in PostgreSQL and mutable bucket state in Redis Hashes, enabling O(1) updates via a single Redis EVAL per request.",
      "Migrated bucket state from PostgreSQL to Redis, increasing throughput by 93% (365 -> 705 req/sec) and reducing average latency by 52% (255 ms -> 125 ms) while lowering P95 latency to 260 ms.",
      "Built a custom multithreaded benchmarking framework, stress-testing 1,000+ concurrent requests against a 100-request limit — blocking 900 requests with zero race conditions and zero HTTP errors.",
    ],
    caseStudy: {
      problem:
        "Single-node in-memory counters break down across distributed deployments, while database-backed counters introduce lock contention and high latency under burst traffic.",
      architecture:
        "Hybrid persistence separates slow-changing client rate configurations in PostgreSQL from hot mutable token bucket state stored in Redis Hashes, queried atomically through Lua scripts.",
      implementation:
        "Implemented configurable per-client REST APIs in Java 17 & Spring Boot, executing token refill and consumption in one atomic Redis EVAL call and validating correctness with a custom multithreaded load harness and JUnit.",
      performance:
        "Throughput climbed 93% (365 -> 705 req/sec), average latency dropped 52% (255 ms -> 125 ms), and P95 latency settled at 260 ms under 1,000+ concurrent simulated clients with zero race conditions or HTTP errors.",
      challenges: [
        "Guaranteeing strict atomicity across read-refill-decrement steps under 1,000+ concurrent threads",
        "Eliminating database write bottlenecks by moving hot bucket state into Redis Hashes",
        "Validating exact rejection boundaries (100 allowed / 900 blocked) via multithreaded stress testing",
      ],
    },
  },
  {
    id: 2,
    slug: "vidflow-video-processing-queue",
    title: "VidFlow – Video Processing Queue",
    shortTitle: "VidFlow",
    domain: "Event-Driven Architecture",
    category: "distributed",
    role: "Systems & Backend Engineer",
    status: "Open Source · 7-Service Stack",
    color: "#2bb8ff",
    featured: true,
    shortDescription:
      "Event-driven video transcoding pipeline decoupling uploads from FFmpeg workers using Kafka, PostgreSQL, MinIO, and Grafana.",
    description:
      "Engineered an event-driven video transcoding pipeline using Java 21, Spring Boot 3.5, and Kafka (3 partitions, 3 consumers), decoupling uploads from FFmpeg processing with HTTP 202 Accepted in 1.3s and full Prometheus/Grafana observability.",
    techStack: [
      "Java 21",
      "Spring Boot 3.5",
      "Kafka 4.0",
      "PostgreSQL 17",
      "FFmpeg",
      "MinIO",
      "Docker",
      "Prometheus",
      "Grafana",
      "Micrometer",
    ],
    tags: ["Kafka", "Event-Driven", "FFmpeg", "Observability"],
    github: "https://github.com/swarajborse/video_processing_queue",
    live: null,
    facts: [
      { value: "-61%", label: "Batch time (146s -> 56s, 1->3 workers)" },
      { value: "1.3s", label: "Async HTTP 202 upload accept" },
      { value: "7", label: "Containerized services + DLQ" },
    ],
    diagram: {
      caption:
        "Async upload ingestion returns HTTP 202 in 1.3s, partitioning transcoding across 3 Kafka consumers with DLQ, stale-job heartbeat recovery, and Micrometer metrics.",
      nodes: [
        { id: "upload", label: "UPLOAD API", sub: "HTTP 202 in 1.3s", x: 30, y: 65, kind: "io" },
        { id: "kafka", label: "KAFKA 4.0", sub: "3 partitions · DLQ", x: 275, y: 65, kind: "gate" },
        { id: "ffmpeg", label: "FFMPEG WORKERS", sub: "3x parallel · 9 formats", x: 525, y: 65, kind: "step" },
        { id: "minio", label: "MINIO OBJECT", sub: "Idempotent media", x: 775, y: 65, kind: "store" },
        { id: "pg", label: "POSTGRESQL 17", sub: "4 states · 3x retries", x: 275, y: 265, kind: "store" },
        { id: "obs", label: "PROMETHEUS", sub: "Micrometer & Grafana", x: 525, y: 265, kind: "model" },
      ],
      edges: [
        ["upload", "kafka"],
        ["kafka", "ffmpeg"],
        ["ffmpeg", "minio"],
        ["upload", "pg"],
        ["ffmpeg", "pg"],
        ["ffmpeg", "obs"],
      ],
    },
    highlights: [
      "Engineered an event-driven video transcoding pipeline using Java 21, Spring Boot 3.5, and Kafka (3 partitions, 3 consumers), returning HTTP 202 Accepted in 1.3s.",
      "Benchmarked FFmpeg transcoding across 20 MB, 50 MB, and 100 MB 1080p videos (3 runs each), averaging 11s, 26s, and 49s to establish processing baselines.",
      "Evaluated 3 concurrency levels on 100 MB videos; scaling from 1 to 3 workers cut total batch completion time by ~61% (146s -> 56s).",
      "Designed a fault-tolerant PostgreSQL job lifecycle with 4 states, 3 retries with backoff, Kafka Dead Letter Queue (DLQ), heartbeat-based stale-job recovery, and idempotent uploads via unique idempotencyKey constraints.",
      "Containerized as a 7-service Docker Compose stack (PostgreSQL 17, Kafka 4.0, MinIO, Prometheus, Grafana) supporting 9 video formats with Micrometer metrics.",
    ],
    caseStudy: {
      problem:
        "Synchronous video transcoding exhausts request threads and causes HTTP timeouts under concurrent 1080p uploads without durable retry or stale-worker recovery.",
      architecture:
        "API nodes persist idempotent jobs in PostgreSQL 17, publish events to a 3-partition Kafka 4.0 topic, and delegate heavy FFmpeg encoding across 3 parallel worker consumers writing outputs to MinIO.",
      implementation:
        "Implemented a 4-state job machine, 3 exponential-backoff retries, Kafka DLQ routing, heartbeat monitoring for crashed workers, and Micrometer instrumentation exported to Prometheus and Grafana across a 7-service Docker Compose stack.",
      performance:
        "Upload ingestion responds in 1.3s (HTTP 202). Across 100 MB 1080p video batches, scaling workers from 1 to 3 reduced completion time by ~61% (146s -> 56s), with 11s / 26s / 49s baselines for 20 / 50 / 100 MB files.",
      challenges: [
        "Preventing duplicate processing during retries via unique idempotencyKey database constraints",
        "Recovering crashed transcode workers safely using periodic heartbeat leases",
        "Tuning Kafka partition parallelism alongside CPU-bound FFmpeg worker concurrency",
      ],
    },
  },
  {
    id: 3,
    slug: "civicpulse",
    title: "CivicPulse",
    shortTitle: "CivicPulse",
    domain: "Repository · Details Pending",
    category: "pending",
    role: "Developer",
    status: "Private / Details Pending",
    color: "#ff66a3",
    featured: false,
    shortDescription:
      "Placeholder entry for CivicPulse (github.com/swarajborse/CivicPulse). Share repository details or make the repo public to populate summary, tech stack, and highlights.",
    description:
      "Linked to https://github.com/swarajborse/CivicPulse. Because the repository is currently private or not publicly accessible, summary, tech stack, and architectural highlights are placeholders pending your project details.",
    techStack: ["Details Pending"],
    tags: ["GitHub Linked", "Details Pending"],
    github: "https://github.com/swarajborse/CivicPulse",
    live: null,
    facts: [
      { value: "GitHub", label: "swarajborse/CivicPulse" },
      { value: "Pending", label: "Stack & metrics placeholder" },
    ],
    diagram: null,
    highlights: [
      "Placeholder: share the project's key features, tech stack, and benchmarks to populate this case study.",
    ],
    caseStudy: null,
  },
  {
    id: 4,
    slug: "chatbot",
    title: "Chatbot",
    shortTitle: "Chatbot",
    domain: "Repository · Details Pending",
    category: "pending",
    role: "Developer",
    status: "Private / Details Pending",
    color: "#2ce69b",
    featured: false,
    shortDescription:
      "Placeholder entry for Chatbot (github.com/swarajborse/chatbot-). Share repository details or make the repo public to populate summary, tech stack, and highlights.",
    description:
      "Linked to https://github.com/swarajborse/chatbot-. Because the repository is currently private or not publicly accessible, summary, tech stack, and architectural highlights are placeholders pending your project details.",
    techStack: ["Details Pending"],
    tags: ["GitHub Linked", "Details Pending"],
    github: "https://github.com/swarajborse/chatbot-",
    live: null,
    facts: [
      { value: "GitHub", label: "swarajborse/chatbot-" },
      { value: "Pending", label: "Stack & metrics placeholder" },
    ],
    diagram: null,
    highlights: [
      "Placeholder: share the project's key features, tech stack, and benchmarks to populate this case study.",
    ],
    caseStudy: null,
  },
  {
    id: 5,
    slug: "sahasathi-community-platform",
    title: "SahaSathi – Community Engagement Platform",
    shortTitle: "SahaSathi",
    domain: "Full Stack",
    category: "fullstack",
    role: "Full Stack Developer",
    status: "Open Source · Full Stack",
    color: "#a78bfa",
    featured: false,
    shortDescription:
      "Hyperlocal platform helping senior citizens discover nearby activities, join communities, and chat in real time.",
    description:
      "A full-stack hyperlocal platform built with Java 21, Spring Boot, React, Tailwind CSS, MySQL, and Firebase to help senior citizens discover nearby activities, connect with peers, and participate in local events.",
    techStack: [
      "Java 21",
      "Spring Boot",
      "React",
      "MySQL",
      "Firebase",
      "Tailwind CSS",
    ],
    tags: ["Full Stack", "React", "Spring Boot", "Community"],
    github: "https://github.com/swarajborse/SahaSathi_26",
    live: null,
    facts: [
      { value: "OTP", label: "Firebase phone authentication" },
      { value: "Live", label: "Real-time chat & event calendar" },
    ],
    diagram: {
      caption:
        "React frontend authenticates via Firebase Phone OTP and interacts with Spring Boot 21 REST services backed by MySQL.",
      nodes: [
        { id: "ui", label: "REACT + TAILWIND", sub: "Accessible senior UI", x: 30, y: 175, kind: "io" },
        { id: "fb", label: "FIREBASE AUTH", sub: "Phone OTP & chat", x: 280, y: 175, kind: "gate" },
        { id: "api", label: "SPRING BOOT 21", sub: "Events & community API", x: 530, y: 175, kind: "step" },
        { id: "db", label: "MYSQL DATABASE", sub: "Users & activity state", x: 775, y: 175, kind: "store" },
      ],
      edges: [
        ["ui", "fb"],
        ["fb", "api"],
        ["api", "db"],
      ],
    },
    highlights: [
      "Full-stack platform designed for senior citizen community discovery and social engagement.",
      "Integrated Firebase phone OTP authentication and real-time chat/notifications.",
      "Built activity and community management CRUD flows with an interactive monthly event calendar.",
      "Added Aadhaar-based age verification workflow for trusted community access.",
    ],
    caseStudy: {
      problem:
        "Senior citizens often lack accessible, trusted local platforms to find nearby events and build neighborhood connections.",
      architecture:
        "React SPA communicating with a Spring Boot 21 backend over REST APIs, paired with MySQL persistence and Firebase for phone OTP and messaging.",
      implementation:
        "Developed clean CRUD modules for local groups and activities, an interactive month-view event calendar, and streamlined verification flows.",
      performance:
        "Delivered responsive mobile-first layouts with clear contrast and simplified onboarding via phone OTP.",
      challenges: [
        "Designing an intuitive UI tailored for low-friction senior accessibility",
        "Coordinating real-time chat state alongside relational MySQL event schedules",
      ],
    },
  },
  {
    id: 6,
    slug: "bank-management-system",
    title: "Bank Management System",
    shortTitle: "Bank Management",
    domain: "Backend",
    category: "backend",
    role: "Backend Developer",
    status: "Open Source · Backend",
    color: "#ffc400",
    featured: false,
    shortDescription:
      "Relational backend banking service built with Java, Spring Boot, Spring Data JPA, and PostgreSQL.",
    description:
      "A backend banking management system built with Java and Spring Boot featuring customer accounts, transactional operations, input validation, and PostgreSQL persistence via Spring Data JPA.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "REST APIs",
    ],
    tags: ["Spring Boot", "REST API", "PostgreSQL", "Transactions"],
    github: "https://github.com/swarajborse/banking_system",
    live: null,
    facts: [
      { value: "ACID", label: "Transactional account operations" },
      { value: "JPA", label: "Normalized PostgreSQL schema" },
    ],
    diagram: null,
    highlights: [
      "Customer onboarding and account lifecycle CRUD REST APIs.",
      "Transactional deposit, withdrawal, and account history tracking.",
      "Relational persistence modeled with Spring Data JPA, Hibernate, and PostgreSQL.",
      "Centralized exception handling and strict request validation.",
    ],
    caseStudy: {
      problem:
        "Core banking workflows require reliable relational integrity, explicit validation, and predictable error contracts.",
      architecture:
        "Layered Spring Boot REST architecture separating controllers, transactional service logic, and JPA repositories over PostgreSQL.",
      implementation:
        "Built customer, account, and transaction endpoints with global exception mapping and schema normalization.",
      performance:
        "Ensured atomic balance updates and clean API error responses across invalid or insufficient-fund operations.",
      challenges: [
        "Maintaining consistent account balances across transactional updates",
        "Structuring clear domain exception hierarchies for REST consumers",
      ],
    },
  },
  {
    id: 7,
    slug: "todo-app-springboot",
    title: "Todo App – Spring Boot",
    shortTitle: "Todo App",
    domain: "Full Stack",
    category: "fullstack",
    role: "Java Developer",
    status: "Open Source · SSR",
    color: "#c6ff2e",
    featured: false,
    shortDescription:
      "Server-rendered task management application using Spring Boot, Thymeleaf, Spring Data JPA, and MySQL.",
    description:
      "A clean server-rendered task management application demonstrating Spring Boot MVC fundamentals, Thymeleaf templating, Spring Data JPA persistence, and MySQL storage.",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Thymeleaf",
      "Spring Data JPA",
      "MySQL",
      "Bootstrap",
    ],
    tags: ["Spring Boot", "Thymeleaf", "MySQL", "MVC"],
    github: "https://github.com/swarajborse/todo-app-springboot",
    live: null,
    facts: [
      { value: "MVC", label: "Server-rendered Thymeleaf flow" },
      { value: "CRUD", label: "Persistent MySQL task store" },
    ],
    diagram: null,
    highlights: [
      "Full task lifecycle: create, toggle completion, edit, and delete.",
      "Server-side HTML rendering via Thymeleaf templates.",
      "Database persistence using Spring Data JPA and MySQL.",
      "Responsive interface styled with Bootstrap.",
    ],
    caseStudy: {
      problem:
        "Demonstrate clean Spring MVC separation without client-side bundle overhead.",
      architecture:
        "Traditional Spring Boot MVC controller layer rendering Thymeleaf views directly from MySQL-backed JPA entities.",
      implementation:
        "Built task CRUD controllers, status toggles, and clean responsive template layouts.",
      performance:
        "Zero-JS-required server-rendered task workflows with instant form submissions.",
      challenges: [
        "Keeping controller handlers concise and cleanly mapping form validation errors",
      ],
    },
  },
];

export default projects;
