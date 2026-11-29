export const RESUME_DATA = {
  personal: {
    name: "Gunal S.",
    role: "Full-Stack Developer | Software Engineer",
    title: "Full-Stack Developer & Software Engineer",
    location: "Puducherry, India",
    email: "sivagunal15@gmail.com",
    phone: "+91 9500856348",
    github: "https://github.com/Gunal1509",
    githubHandle: "Gunal1509",
    linkedin: "https://linkedin.com/in/Gunal-s",
    linkedinHandle: "Gunal-s",
    leetcode: "https://leetcode.com/u/Gunal_15/",
    leetcodeHandle: "Gunal_15",
    codeforces: "https://codeforces.com/profile/Gunal_S15",
    codeforcesHandle: "Gunal_S15",
    summary:
      "Full-Stack Developer and Software Engineer with an 8.82 CGPA background in Information Technology. Experienced in engineering high-throughput backend services with Spring Boot, FastAPI, and Node.js, and crafting responsive, tactile web interfaces with React. Passionate about distributed systems, cloud services, and applied AI applications.",
    positioning:
      "Full-Stack Developer & Software Engineer building scalable backend microservices, resilient APIs, and fluid, responsive web applications."
  },

  skills: {
    categories: [
      {
        id: "programming",
        name: "Programming",
        description: "Core algorithmic problem-solving, object-oriented design, and type-safe systems",
        items: [
          { 
            name: "Java", 
            role: "Enterprise backend development with Spring Boot, multithreading, robust object-oriented domain models, and ACID-compliant persistence layers." 
          },
          { 
            name: "Python", 
            role: "Primary language for FastAPI microservices, asynchronous DAG pipeline orchestration, ML telemetry scoring, and automated test harnesses." 
          }
        ]
      },
      {
        id: "frontend",
        name: "Frontend",
        description: "Responsive client architectures, component state management, and tactile user interfaces",
        items: [
          { 
            name: "ReactJS", 
            role: "Single-page application architecture, concurrent UI features, custom hooks, Server-Sent Events (SSE) consumption, and performance optimization." 
          },
          { 
            name: "HTML", 
            role: "Semantic web markup, accessible DOM hierarchies (WCAG compliance), SEO-structured data, and responsive document standards." 
          },
          { 
            name: "CSS", 
            role: "Modern layout systems (Flexbox, CSS Grid), CSS custom properties, dark-mode styling tokens, keyframe animations, and Bootstrap responsive utilities." 
          }
        ]
      },
      {
        id: "backend",
        name: "Backend",
        description: "High-throughput asynchronous servers, enterprise microservices, and secure API gateways",
        items: [
          { 
            name: "Spring Boot", 
            role: "Production-grade microservices with Spring Data JPA/Hibernate, Spring Security with JWT & RBAC, and clean architectural boundaries." 
          },
          { 
            name: "FastAPI", 
            role: "High-performance Python asynchronous APIs with Pydantic type validation, real-time SSE streaming, and low-latency payload processing." 
          },
          { 
            name: "Node.js", 
            role: "Event-driven asynchronous JavaScript runtime for building scalable server-side tools, WebSockets, and lightweight microservices." 
          }
        ]
      },
      {
        id: "database",
        name: "Database",
        description: "Relational data modeling, ACID transactions, indexing, and scalable storage",
        items: [
          { 
            name: "MySQL", 
            role: "Relational schema design, normalization, complex joins, student/campus records, and transactional consistency." 
          },
          { 
            name: "PostgreSQL", 
            role: "Advanced relational database powering order lifecycle management, inventory state tracking, JSONB queries, and high-concurrency workloads." 
          }
        ]
      },
      {
        id: "tools",
        name: "Tools",
        description: "Version control, automated API testing, contract verification, and debugging tools",
        items: [
          { 
            name: "GitHub", 
            role: "Git source code version control, collaborative code reviews, branching workflows, and automated CI/CD deployment pipelines." 
          },
          { 
            name: "Postman", 
            role: "REST API contract testing, automated test collection runners, mock servers, and authentication header validation." 
          }
        ]
      }
    ]
  },

  projects: [
    {
      id: "synaptiq",
      title: "SYNAPTIQ",
      subtitle: "Full-Stack AI Campus Assistance Platform",
      tagline: "An integrated campus platform unifying real-time student query resolution with administrative and academic file management.",
      category: "Full-Stack / AI",
      featured: true,
      technologies: ["ReactJS", "FastAPI", "MySQL", "JWT", "Axios", "Python AI", "RESTful APIs"],
      problem:
        "College campuses struggle with fragmented communication channels, delayed student query resolution, and manual academic file distribution.",
      solution:
        "Engineered an integrated campus platform that couples an interactive AI chatbot for student queries with file management, secure academic modules, and role-based student/staff access control.",
      keyFeatures: [
        "Interactive AI Chatbot: Delivers real-time contextual responses and categorization for campus administrative and course queries.",
        "Secure File Infrastructure: High-throughput document and academic resource upload engine with metadata tagging.",
        "JWT Security Layer: Role-based authorization protecting student and administrative endpoints from unauthorized access.",
        "Responsive SPA Interface: Dynamic client dashboard built with ReactJS and Axios with clean state management."
      ],
      myContribution:
        "Architected the full-stack system: built secure FastAPI endpoints with JWT verification, designed the MySQL database schema for academic entities, and engineered client-side state handling and Axios HTTP communication.",
      architecture: [
        { layer: "Client Interface", desc: "ReactJS SPA + Axios HTTP Client" },
        { layer: "Security Gateway", desc: "FastAPI REST API + JWT Authentication" },
        { layer: "AI Query Engine", desc: "Natural Language Chatbot & Query Classifier" },
        { layer: "Storage Engine", desc: "MySQL Relational Database + File Storage" }
      ],
      flow: ["ReactJS Client (Axios)", "FastAPI Gateway (JWT)", "AI Query Classifier", "MySQL Database", "Structured Response"],
      github: "https://github.com/Gunal1509/SynaptiQ-smart-AI-campus",
      liveDemo: null,
      status: "Production Ready · Verified"
    },
    {
      id: "synqra",
      title: "SYNQRA",
      subtitle: "Supply Chain & Order Management System",
      tagline: "Full-stack AI-enabled supply chain platform with ML-driven supplier risk prediction and role-based lifecycle management.",
      category: "Enterprise / ML",
      featured: true,
      technologies: ["ReactJS", "Spring Boot", "PostgreSQL", "Python ML", "JWT", "Java", "RESTful APIs"],
      problem:
        "Supply chains suffer from opaque supplier reliability, delayed risk identification, disconnected inventory state, and uncoordinated order workflows.",
      solution:
        "Built an end-to-end management platform uniting supplier tracking, order processing, and shipment workflows with an integrated Python machine learning model for supplier reliability and delivery risk prediction.",
      keyFeatures: [
        "ML Supplier Risk Predictor: Integrated Python machine learning model evaluating supplier reliability scores and delivery delay probabilities.",
        "Complete Lifecycle Tracking: End-to-end state tracking across suppliers, purchase orders, shipments, and inventory stocks.",
        "Spring Security with JWT: Role-based authorization and protected endpoints guaranteeing transactional data integrity.",
        "Administrative Dashboard: Real-time operational analytics, inventory status notifications, and comprehensive CRUD operations."
      ],
      myContribution:
        "Developed full-stack architecture connecting ReactJS frontend with Spring Boot backend services, designed PostgreSQL entity relationships, and integrated the Python ML risk forecasting module.",
      architecture: [
        { layer: "Frontend Layer", desc: "ReactJS Dashboard with Protected Routes" },
        { layer: "Backend Core", desc: "Spring Boot Microservice + RBAC Security" },
        { layer: "Intelligence Engine", desc: "Python-based Machine Learning Risk Predictor" },
        { layer: "Data Layer", desc: "PostgreSQL with ACID Transactional Safety" }
      ],
      flow: ["ReactJS Frontend", "Spring Boot REST Core", "Python ML Risk Engine", "PostgreSQL Database", "Operational Dashboard"],
      github: "https://github.com/Gunal1509",
      liveDemo: null,
      status: "Production Ready · Full Stack"
    },
    {
      id: "verifin",
      title: "VERIFIN",
      subtitle: "Adaptive Multi-Agent Financial Intelligence System",
      tagline: "Forward-deployed multi-agent copilot evaluating MSME credit risk with deterministic DAG orchestration and zero-disbursal guarantee.",
      category: "Fintech / Multi-Agent",
      featured: true,
      technologies: ["Python", "FastAPI", "NetworkX", "Model Context Protocol (MCP)", "ReactJS", "Pytest", "SSE"],
      problem:
        "Evaluating MSME credit applications is bottlenecked by manual multi-document triangulation, hidden circular trading fraud rings, and operational risks of accidental fund disbursal.",
      solution:
        "Engineered an adaptive multi-agent copilot that executes financial formulas deterministically in pure Python, schedules 11 specialized stage agents across concurrent waves in a NetworkX DAG, validates GST vs bank records through a Trust Gate, and guarantees zero disbursal by design.",
      keyFeatures: [
        "Deterministic Formula Engine: Financial metrics (DSCR, turnover gap, loan sizing) are computed strictly in code; models explain findings without computing arithmetic.",
        "Adaptive Parallel DAG Workflow: NetworkX DAG wave scheduler with asyncio.gather and SHA-256 input-hash caching for 0ms execution on unchanged stages.",
        "Zero Disbursal Guarantee: Fund release APIs are physically excluded from codebase, verified by automated route scanning tests (test_zero_disbursal.py).",
        "Deterministic Trust Gate (A/B/C): Triangulates GST filings against bank statements to protect honest cash merchants while flagging suspicious circular trading.",
        "Model Context Protocol (MCP): Official Python SDK standard with 10 deterministic tools and forward-deployed data connectors."
      ],
      myContribution:
        "Architected the full system end-to-end: built the NetworkX DAG wave orchestrator and SHA-256 caching engine, implemented deterministic underwriting algorithms, authored the 54-test automated pytest verification suite, and engineered the live SSE streaming Agent Theatre.",
      architecture: [
        { layer: "Client & Edge", desc: "ReactJS + Agent Theatre (Live SSE Streams)" },
        { layer: "Orchestrator Core", desc: "NetworkX Dynamic DAG Wave Scheduler + SHA-256 Cache" },
        { layer: "Pipeline Agents", desc: "11 Specialized Concurrent Agents (Intake, Trust Gate, DSCR, CAM)" },
        { layer: "MCP Standard Layer", desc: "10 Forward-Deployed Tools (GST, CIBIL Bureau, Core Banking)" }
      ],
      flow: ["Intake & Bureau (Wave 0)", "Trust Gate Triangulation (Wave 1)", "DSCR & Fraud Loops (Wave 2)", "Structuring & Policy (Waves 3-5)", "CAM Memo & Validator (Wave 6)"],
      github: "https://github.com/Gunal1509",
      liveDemo: null,
      status: "Production Ready · 54 Pytests Passed"
    },
    {
      id: "digital-twin",
      title: "Digital Twin Inventory",
      subtitle: "Real-Time 3D Warehouse & Inventory Telemetry Platform",
      tagline: "Interactive 3D digital twin platform simulating spatial warehouse bin layouts, real-time stock levels, and IoT rack telemetry.",
      category: "3D Graphics / Systems",
      featured: true,
      technologies: ["ReactJS", "Node.js", "WebSockets", "PostgreSQL", "CSS 3D / Three.js", "REST APIs"],
      problem:
        "Warehouse supervisors struggle with disconnected 2D spreadsheets that fail to convey physical spatial bottlenecks, stock replenishment urgency, and real-time bay utilization.",
      solution:
        "Developed a real-time digital twin inventory platform featuring an interactive 3D spatial visualizer of warehouse aisles and bays, coupled with WebSocket live telemetry updates for instant stock status and replenishment alerts.",
      keyFeatures: [
        "Interactive 3D Warehouse Map: Navigable spatial layout rendering warehouse bays, stock capacity levels, and temperature/humidity telemetry.",
        "Real-Time WebSocket Streams: Live event subscription streaming inventory movement, picker operations, and threshold alerts without page refreshes.",
        "Smart Replenishment Engine: Automated calculation of reorder points and bin allocation based on velocity and physical dimensions.",
        "Audit Trail & Historical Telemetry: PostgreSQL database logging all stock movements with timestamped audit compliance."
      ],
      myContribution:
        "Engineered the responsive 3D interactive warehouse visualization, constructed the Node.js WebSocket event broadcaster, designed the PostgreSQL spatial schema, and implemented real-time client state synchronization.",
      architecture: [
        { layer: "Client Visualizer", desc: "ReactJS + Interactive 3D Spatial Canvas + WebSockets" },
        { layer: "Streaming Gateway", desc: "Node.js WebSocket Telemetry Server + Event Broker" },
        { layer: "Business Logic", desc: "Replenishment & Bin Allocation Rules Engine" },
        { layer: "Database", desc: "PostgreSQL with Spatial Indexing & Audit Logging" }
      ],
      flow: ["Sensor / Inventory Event", "WebSocket Gateway", "Node.js Event Broker", "PostgreSQL Persistence", "Live 3D Canvas Update"],
      github: "https://github.com/Gunal1509",
      liveDemo: null,
      status: "Architecture Verified · Active"
    },
    {
      id: "sentimentflow",
      title: "SentimentFlow AI",
      subtitle: "Real-Time NLP & Sentiment Streaming Pipeline",
      tagline: "High-throughput asynchronous NLP processing pipeline analyzing live customer feedback streams and generating automated sentiment intelligence.",
      category: "NLP / Streaming",
      featured: true,
      technologies: ["Python", "FastAPI", "ReactJS", "Server-Sent Events (SSE)", "Scikit-Learn / PyTorch", "PostgreSQL"],
      problem:
        "Enterprises receive millions of customer reviews and support tickets across channels but lack low-latency sentiment categorization to detect emerging PR crises or service degradations.",
      solution:
        "Architected an asynchronous sentiment processing pipeline utilizing FastAPI and transformer-based sentiment models to ingest text streams, classify sentiment polarity in under 45ms, and broadcast live sentiment telemetry via SSE.",
      keyFeatures: [
        "Sub-50ms Sentiment Inference: Asynchronous worker pipeline classifying polarity (Positive, Neutral, Negative) and confidence scores in real time.",
        "Server-Sent Events (SSE) Broadcast: Pushes live sentiment telemetry directly to operator cockpits without polling overhead.",
        "Trend & Anomaly Detection: Statistical rolling-window analysis flagging rapid spikes in negative sentiment for rapid incident response.",
        "Interactive Analytics Dashboard: ReactJS interface featuring real-time stream graphs, confidence heatmaps, and keyword breakdown."
      ],
      myContribution:
        "Designed the asynchronous FastAPI ingestion pipeline, integrated the NLP sentiment classification model with token batching, implemented the SSE broadcast mechanism, and built the live ReactJS telemetry dashboard.",
      architecture: [
        { layer: "Stream Cockpit", desc: "ReactJS Dashboard with Live SSE Feed & Polarity Charts" },
        { layer: "Streaming Backend", desc: "FastAPI Asynchronous Pipeline + SSE Broadcaster" },
        { layer: "Inference Engine", desc: "Optimized NLP Tokenizer & Sentiment Classifier" },
        { layer: "Storage", desc: "PostgreSQL Time-Series Logging & Aggregations" }
      ],
      flow: ["Incoming Feedback Stream", "FastAPI Ingestion Endpoint", "Async NLP Sentiment Model", "PostgreSQL Logging", "SSE Push to React Dashboard"],
      github: "https://github.com/Gunal1509",
      liveDemo: null,
      status: "Production Ready · Real-Time"
    }
  ],

  experience: [
    {
      id: "uptoskill",
      company: "UptoSkill",
      role: "Web Development Intern",
      period: "March 2026 – June 2026",
      exactDates: "16 March 2026 – 16 June 2026",
      location: "New Delhi / Remote",
      verificationRef: "US-EXP-2026-H2543AA",
      verificationContact: "verify@uptoskills.in",
      signatory: "Shivam Agarwal (Authorized Signatory)",
      responsibilities: [
        "Developed responsive, high-performance web applications using HTML, CSS, JavaScript, and ReactJS.",
        "Collaborated across UI development, REST API integration, database connectivity, and rigorous debugging.",
        "Engineered reliable web interfaces ensuring cross-browser compatibility, accessible markup, and maintainable frontend architecture.",
        "Demonstrated strong analytical thinking, disciplined execution, and active collaboration in an agile team workflow."
      ],
      technologies: ["ReactJS", "JavaScript", "HTML", "CSS", "REST APIs", "Debugging"],
      outcome: "Successfully completed internship with official Experience Letter certification (Ref: US-EXP-2026-H2543AA), delivering verified production web application features."
    }
  ],

  education: [
    {
      degree: "B.Tech, Information Technology",
      institution: "Sri Manakula Vinayagar Engineering College",
      location: "Puducherry, India",
      period: "2023 – 2027",
      metric: "CGPA: 8.82",
      highlights: "Coursework in Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management Systems, Software Engineering, and Operating Systems."
    },
    {
      degree: "Higher Secondary (Class XII)",
      institution: "Vivekanandha Higher Secondary School",
      location: "Puducherry, India",
      period: "2022 – 2023",
      metric: "Percentage: 92.33%",
      highlights: "Distinction in Mathematics, Physics, Chemistry, and Computer Science."
    }
  ],

  achievements: [
    {
      title: "1st Prize Winner — National Hackathon",
      detail: "Secured 1st Prize in a 24-hour national-level hackathon by conceptualizing, architecting, and developing an AI-based working prototype under intense time constraints.",
      badge: "National Level Winner",
      metric: "1st Prize",
      scope: "24-Hour Hackathon",
      highlight: "Award Ceremony Verified",
      hasPhoto: true
    },
    {
      title: "100+ Algorithmic Problems on LeetCode",
      detail: "Solved 100+ coding problems on LeetCode across arrays, dynamic programming, trees, and graphs, strengthening core data structure optimization and time-space complexity management.",
      badge: "LeetCode: Gunal_15",
      metric: "100+",
      scope: "Data Structures & Algorithms",
      link: "https://leetcode.com/u/Gunal_15/"
    },
    {
      title: "5+ Hackathons Demonstrating Innovation",
      detail: "Active participant in 5+ competitive hackathons, collaborating in multidisciplinary teams to ship production-ready prototypes, distributed architectures, and innovative solutions.",
      badge: "5+ Hackathons",
      metric: "5+",
      scope: "Competitive Hackathons",
      link: null
    }
  ],

  certifications: [
    {
      name: "Python for Data Science",
      issuer: "NPTEL, Ministry of Education, Government of India",
      focus: "Statistical modeling, Python algorithms, data structures, and analytical workflows.",
      badge: "NPTEL Certified"
    },
    {
      name: "Full-Stack Development: The Complete Guide",
      issuer: "Udemy",
      focus: "End-to-end full stack architecture, frontend-backend integration, databases, and deployment.",
      badge: "Udemy Certified"
    },
    {
      name: "React Crash Course",
      issuer: "Udemy",
      focus: "React hooks, component lifecycle, modern state management, and responsive UI design.",
      badge: "Udemy Certified"
    }
  ],

  engineeringPrinciples: [
    {
      title: "Deterministic Invariants & Safety-First Logic",
      desc: "Code computes critical business and financial logic deterministically; models explain findings but never execute raw arithmetic without validation."
    },
    {
      title: "Domain-Driven Backend Decomposition",
      desc: "Designing clean architectural boundaries with Spring Boot and FastAPI microservices, isolating data stores and establishing clear API contracts."
    },
    {
      title: "Tactile, High-Performance UI Craft",
      desc: "Building low-latency React interfaces with semantic HTML, fluid typography, smooth micro-interactions, and zero layout shift."
    },
    {
      title: "Rigorous Verification & Test Invariants",
      desc: "Writing deterministic automated test suites (Pytest, JUnit) verifying edge cases, boundary conditions, and security invariants before deployment."
    }
  ]
};
