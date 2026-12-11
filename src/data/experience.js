const experience = [
  {
    id: "genesii-intern",
    kind: "internship",
    badge: "Internship",
    company: "Genesii Web Solutions",
    role: "Software Developer Intern",
    period: "June 2026 – July 2026",
    color: "#c6ff2e",
    summary:
      "Architected 15+ RESTful APIs using Java 17, Spring Boot 3.2, and Spring Data JPA for an end-to-end complaint lifecycle with JWT RBAC and automated SLA tracking — cutting manual issue-processing overhead by ~40%.",
    techStack: [
      "Java 17",
      "Spring Boot 3.2",
      "Spring Data JPA",
      "Spring Security",
      "JWT",
      "RBAC",
      "REST APIs",
    ],
    facts: [
      { value: "15+", label: "RESTful APIs shipped" },
      { value: "~40%", label: "Manual overhead reduced" },
      { value: "24h–7d", label: "Dynamic SLA deadlines" },
    ],
    diagram: {
      caption:
        "Stateless JWT authentication enforces granular RBAC across Citizen, Admin, and Field Worker roles into 15+ complaint lifecycle APIs and automated SLA monitoring.",
      nodes: [
        { id: "roles", label: "CITIZEN / ADMIN", sub: "Field Worker roles", x: 30, y: 175, kind: "io" },
        { id: "auth", label: "SPRING SECURITY", sub: "Stateless JWT + RBAC", x: 275, y: 175, kind: "gate" },
        { id: "apis", label: "15+ REST APIS", sub: "Complaint lifecycle", x: 525, y: 175, kind: "step" },
        { id: "sla", label: "SLA ENGINE", sub: "24h–7d deadlines & alerts", x: 775, y: 65, kind: "model" },
        { id: "audit", label: "AUDIT LOGS", sub: "Transactional trace", x: 775, y: 285, kind: "store" },
      ],
      edges: [
        ["roles", "auth"],
        ["auth", "apis"],
        ["apis", "sla"],
        ["apis", "audit"],
      ],
    },
    highlights: [
      "Architected and developed 15+ RESTful APIs using Java 17, Spring Boot 3.2, and Spring Data JPA to manage the end-to-end complaint lifecycle, reducing manual issue-processing overhead by ~40%.",
      "Engineered stateless authentication and authorization using Spring Security and JWT, implementing granular Role-Based Access Control (RBAC) across Citizen, Admin, and Field Worker roles.",
      "Implemented an automated SLA tracking and priority engine with dynamic resolution deadlines (24 hours to 7 days), overdue ticket alerts, and transactional audit logs for end-to-end traceability.",
    ],
    caseStudy: {
      problem:
        "Manual complaint triage lacked role-scoped security, structured lifecycle transitions, and automated escalation when tickets approached resolution deadlines.",
      architecture:
        "Stateless Spring Security JWT pipeline guarding 15+ REST endpoints with RBAC rules, feeding a transactional persistence layer and a scheduled priority/SLA engine.",
      implementation:
        "Built role-specific workflows for Citizens, Field Workers, and Admins, computed dynamic SLA windows (24h to 7d) by severity, triggered overdue alerts, and persisted immutable audit logs.",
      performance:
        "Reduced manual issue-processing overhead by ~40% while establishing complete audit traceability across every complaint state change.",
      challenges: [
        "Enforcing strict role-level boundaries across shared complaint state transitions",
        "Keeping SLA countdowns, priority escalation, and audit logging transactionally consistent",
      ],
    },
  },
  {
    id: "wce-mlsc",
    kind: "leadership",
    badge: "Leadership",
    company: "WCE MLSC",
    role: "Cyber Security Coordinator",
    period: "2025 – 2026",
    color: "#2bb8ff",
    summary:
      "Organized and presented a Cloud Computing workshop for 200+ students, simplifying core cloud architecture concepts and coordinating club technical activities.",
    techStack: ["Cloud Computing", "Technical Leadership", "Workshops"],
    facts: [
      { value: "200+", label: "Students mentored in workshop" },
      { value: "2025–26", label: "Coordinator tenure" },
    ],
    diagram: null,
    highlights: [
      "Organized and presented a Cloud Computing workshop for 200+ students.",
      "Simplified core cloud computing concepts and practical engineering use cases.",
      "Coordinated technical activities, hands-on sessions, and student engagement.",
    ],
    caseStudy: {
      problem:
        "Bridge classroom CS theory with practical cloud infrastructure fundamentals for undergraduate developers.",
      architecture:
        "Designed an accessible hands-on workshop curriculum covering compute, storage, and real-world deployment workflows.",
      implementation:
        "Delivered live technical walkthroughs to 200+ attendees and coordinated peer technical events throughout the academic year.",
      performance:
        "Successfully engaged 200+ students with interactive sessions and follow-up technical activities.",
      challenges: [
        "Distilling distributed cloud concepts into approachable examples for diverse skill levels",
      ],
    },
  },
  {
    id: "tedx-wce",
    kind: "leadership",
    badge: "Leadership",
    company: "TEDxWCE Sangli",
    role: "Assistant Coordinator",
    period: "2024 – 2025",
    color: "#7c5cff",
    summary:
      "Coordinated logistics, speaker schedules, and live event operations to deliver the TEDxWCE Sangli conference.",
    techStack: ["Operations", "Speaker Coordination", "Event Execution"],
    facts: [
      { value: "TEDx", label: "Campus-wide conference operations" },
      { value: "2024–25", label: "Tenure" },
    ],
    diagram: null,
    highlights: [
      "Managed on-ground logistics and multi-team event operations.",
      "Coordinated speaker timelines, rehearsals, and stage scheduling.",
      "Supported end-to-end execution of the flagship TEDxWCE Sangli event.",
    ],
    caseStudy: {
      problem:
        "Aligning multiple student teams and external speakers on tight live-event schedules.",
      architecture:
        "Structured run-of-show checklists, speaker liaison tracks, and stage cue handoffs.",
      implementation:
        "Coordinated pre-event logistics and live execution across speaker transitions and operations.",
      performance:
        "Delivered seamless speaker coordination and live operational flow across the conference day.",
      challenges: [
        "Managing real-time schedule adjustments across concurrent operational teams",
      ],
    },
  },
];

export default experience;
