export type Service = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
  overview: string;
  outcomes: string[];
  process: { step: string; desc: string }[];
  industries: string[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "software-services",
    number: "01",
    title: "Software Services",
    tagline: "Enterprise web platforms, APIs & cloud systems",
    description:
      "End-to-end enterprise software engineering using Next.js, Node.js, and Python — built for scalability, security, and long-term operational reliability.",
    image: "/images/service-software-rapid.jpg",
    imageAlt: "Enterprise software development team building Next.js, Node.js, and Python applications",
    items: [
      "Next.js Web Applications",
      "Node.js Backend & Microservices",
      "Python APIs & Data Pipelines",
      "Multi-Tenant SaaS Platforms",
      "Enterprise ERP & CRM Systems",
      "Cloud Architecture & DevOps",
    ],
    overview:
      "We architect and deliver mission-critical web applications, SaaS products, and enterprise software platforms using Next.js, Node.js, and Python. Every system is engineered with clean architecture, SEO-ready server rendering, and maintainable codebases.",
    outcomes: [
      "High-performance Next.js frontends with SSR and SEO optimization",
      "Scalable Node.js and Python backend services and REST/GraphQL APIs",
      "Role-based multi-tenant architectures ready for enterprise customers",
      "Automated CI/CD, observability, and cloud deployment pipelines",
    ],
    process: [
      { step: "Architecture & Discovery", desc: "Define domain models, system boundaries, security, and cloud topology." },
      { step: "Core Platform Engineering", desc: "Build Next.js UI, Node.js / Python services, and database schemas." },
      { step: "Integration & QA", desc: "Connect third-party APIs, payment/CRM workflows, and run automated tests." },
      { step: "Production Rollout", desc: "Deploy to cloud infrastructure with monitoring, backups, and SLA support." },
    ],
    industries: ["Travel & Tourism", "Real Estate", "Retail & Commerce", "Construction & Design", "Enterprise SaaS"],
    stack: ["Next.js", "Node.js", "Python", "TypeScript", "PostgreSQL", "Docker"],
    faqs: [
      {
        q: "Why do you use Next.js, Node.js, and Python for enterprise software?",
        a: "Next.js delivers fast, SEO-friendly server-rendered web interfaces, Node.js excels at high-concurrency APIs and real-time services, and Python powers data processing, automation, and AI model integration.",
      },
      {
        q: "Can you build multi-company or multi-tenant SaaS platforms?",
        a: "Yes. Our flagship products like DMC360deg are built on multi-tenant architectures supporting isolated company data, role-based permissions, and centralised administration.",
      },
      {
        q: "Do you handle ongoing maintenance and cloud hosting?",
        a: "Yes. We provide full lifecycle support including cloud infrastructure setup, performance tuning, security patching, and feature evolution.",
      },
    ],
  },
  {
    slug: "rapid-software-development",
    number: "02",
    title: "Rapid Software Development",
    tagline: "From business concept to production MVP in weeks",
    description:
      "Accelerated software delivery combining proven Next.js, Node.js, and Python modules with agile sprint execution to launch MVPs and internal tools fast.",
    image: "/images/hero-enterprise.jpg",
    imageAlt: "Rapid software development architecture and accelerated product delivery",
    items: [
      "Rapid MVP Engineering",
      "Interactive 3D & Configurator Apps",
      "Custom CRM & Operations Portals",
      "API & Third-Party Integrations",
      "Legacy System Modernisation",
      "Dedicated Sprint Delivery Teams",
    ],
    overview:
      "Our Rapid Software Development service helps businesses validate ideas, modernise workflows, and ship production software in weeks instead of quarters — without sacrificing code quality or security.",
    outcomes: [
      "Production-ready MVPs delivered in focused 2-to-6 week milestones",
      "Reusable authentication, billing, CRM, and analytics foundations",
      "Iterative weekly demos with direct stakeholder feedback",
      "Clean, documented Next.js, Node.js, and Python codebases you own",
    ],
    process: [
      { step: "Scope & Blueprint", desc: "Prioritise high-impact features and lock a rapid delivery roadmap." },
      { step: "Sprint Execution", desc: "Parallel frontend, backend, and database development with weekly builds." },
      { step: "User Validation", desc: "Deploy staging environment for real-world testing and refinement." },
      { step: "Launch & Scale", desc: "Go live cleanly and transition smoothly into continuous iteration." },
    ],
    industries: ["Startups", "Real Estate", "Travel & Hospitality", "Retail", "B2B Services"],
    stack: ["Next.js", "Node.js", "Python", "React", "PostgreSQL", "Tailwind CSS"],
    faqs: [
      {
        q: "How does Rapid Software Development maintain code quality at speed?",
        a: "We accelerate delivery by building on battle-tested architectural patterns, automated type checking, and modular components rather than cutting corners on security or testing.",
      },
      {
        q: "What types of applications are best suited for rapid development?",
        a: "Customer portals, B2B/B2C SaaS MVPs, custom CRMs, 3D visualisation tools, booking platforms, and internal operations dashboards.",
      },
      {
        q: "Can a rapid MVP scale into a full enterprise platform later?",
        a: "Yes. Every rapid build uses production-grade Next.js, Node.js, and Python foundations designed to scale without requiring a rewrite.",
      },
    ],
  },
  {
    slug: "ai-model-development",
    number: "03",
    title: "AI Model Development",
    tagline: "Custom machine learning & edge intelligence",
    description:
      "Python-powered AI model development, computer vision, predictive analytics, and TinyML deployment across cloud servers and embedded edge devices.",
    image: "/images/product-virtual-material-studio.jpg",
    imageAlt: "AI model development and computer vision analytics pipeline",
    items: [
      "Custom ML Model Training (Python)",
      "Predictive Maintenance & Forecasting",
      "Anomaly Detection Systems",
      "Computer Vision & Visualisation",
      "Edge AI & TinyML Quantisation",
      "AI API Integration with Node.js / Next.js",
    ],
    overview:
      "We build practical AI models tailored to your domain data — from Python cloud inference pipelines to ultra-compact TinyML models running directly on microcontrollers.",
    outcomes: [
      "Domain-trained models with measurable accuracy and low latency",
      "Seamless integration into Next.js web apps and Node.js APIs",
      "On-device int8 quantised inference for resource-constrained hardware",
      "Automated data pipelines, evaluation, and model versioning",
    ],
    process: [
      { step: "Data Audit & Preparation", desc: "Clean, label, and structure sensor, operational, or visual datasets." },
      { step: "Model Training & Tuning", desc: "Train and benchmark architectures in Python for accuracy and speed." },
      { step: "Optimisation & Packaging", desc: "Containerise for cloud APIs or quantise for edge microcontrollers." },
      { step: "Production Deployment", desc: "Expose via REST/MQTT endpoints with drift and accuracy monitoring." },
    ],
    industries: ["Manufacturing", "Agriculture", "Real Estate & Design", "Healthcare", "Smart Infrastructure"],
    stack: ["Python", "PyTorch", "TensorFlow", "TFLite Micro", "FastAPI", "ONNX"],
    faqs: [
      {
        q: "Can you integrate custom Python AI models into our Next.js or Node.js application?",
        a: "Yes. We package trained Python models behind high-throughput FastAPI microservices or ONNX runtimes so your Next.js and Node.js applications can consume predictions in real time.",
      },
      {
        q: "Do you deploy AI models on IoT hardware as well as the cloud?",
        a: "Yes. We develop both cloud-hosted ML pipelines and quantised Edge AI / TinyML models that run locally on ESP32 and STM32 microcontrollers.",
      },
      {
        q: "What if we don't have a large labelled dataset yet?",
        a: "We help design data collection pipelines, sensor logging firmware, and synthetic augmentation strategies to build reliable training datasets.",
      },
    ],
  },
  {
    slug: "iot-development",
    number: "04",
    title: "IoT Development",
    tagline: "From prototype to connected fleet",
    description:
      "Full-stack IoT engineering covering custom hardware, PCB design, embedded firmware, LoRa/Wi-Fi/4G connectivity, cloud brokers, and web/mobile dashboards.",
    image: "/images/iot-prototype.jpg",
    imageAlt: "IoT development workbench with custom PCBs, ESP32, STM32, and wireless sensors",
    items: [
      "IoT Concept & Architecture Design",
      "Custom Hardware & PCB Layout",
      "ESP32, STM32 & Arduino Firmware",
      "LoRa, Wi-Fi, BLE, GSM & 4G Connectivity",
      "MQTT & Cloud Telemetry Backends",
      "Proof of Concept (PoC) to Manufacturing",
    ],
    overview:
      "We transform IoT concepts into working hardware and cloud platforms. Our engineering team handles schematic design, microcontroller firmware, wireless telemetry, and Next.js/Node.js monitoring dashboards under one roof.",
    outcomes: [
      "Working IoT Proof of Concept (PoC) and functional hardware prototypes",
      "Low-power, solar-ready, and offline-capable embedded firmware",
      "Reliable wireless telemetry over LoRa, Wi-Fi, BLE, and 4G",
      "End-to-end web and mobile dashboards with real-time alerts",
    ],
    process: [
      { step: "Concept & Feasibility", desc: "Select sensors, MCUs, power budget, and wireless topology." },
      { step: "Hardware & Firmware Build", desc: "Design schematics/PCBs and write robust C/C++ firmware." },
      { step: "Cloud & Dashboard", desc: "Build MQTT ingestion, Node.js/Python APIs, and control dashboards." },
      { step: "Validation & Scale", desc: "Field testing, calibration, enclosure prep, and production support." },
    ],
    industries: ["Water Management", "Agriculture", "Industrial Automation", "Smart Homes", "Healthcare"],
    stack: ["ESP32", "STM32", "Arduino", "LoRa", "MQTT", "Node.js", "Python"],
    faqs: [
      {
        q: "Can you take an IoT idea from a rough concept to a working prototype?",
        a: "Yes. Our IoT Prototype Development workflow takes your requirements through architecture, sensor selection, PCB design, firmware, and a live cloud dashboard.",
      },
      {
        q: "How do your IoT devices handle poor or intermittent internet connectivity?",
        a: "We design offline-capable firmware with local buffering, local displays/buzzers, and reliable MQTT QoS synchronisation once connectivity returns.",
      },
      {
        q: "Do you build solar-powered IoT devices?",
        a: "Yes. Both our JalTrack water monitoring unit and Solar Agriculture IoT nodes are engineered for low-power solar operation in outdoor environments.",
      },
    ],
  },
  {
    slug: "smart-device-development",
    number: "05",
    title: "Smart Device Development",
    tagline: "Home · Industry · Agriculture",
    description:
      "Purpose-built smart connected devices and automation systems engineered for residential smart homes, industrial facilities, and solar-powered agriculture.",
    image: "/images/iot-solar-agriculture.jpg",
    imageAlt: "Smart device development for home, industry, and solar-powered agriculture",
    items: [
      "Smart Home Automation & JalTrack",
      "Industrial Condition & Energy Monitoring",
      "Solar-Powered Agriculture IoT",
      "Automated Pump & Irrigation Control",
      "Home Assistant & MQTT Integration",
      "Remote Multi-Site Device Dashboards",
    ],
    overview:
      "We engineer practical, field-tested smart devices across three core sectors: Smart Home (water management, relays, Home Assistant), Industry (predictive maintenance, environmental & energy telemetry), and Agriculture (solar soil monitoring and automated irrigation).",
    outcomes: [
      "Smart Home: Automated water level monitoring, leak alerts, and pump protection",
      "Industry: Real-time equipment telemetry, threshold alerts, and downtime reduction",
      "Agriculture: Solar-powered soil moisture tracking and automated drip irrigation",
      "Unified web and mobile control across all connected device fleets",
    ],
    process: [
      { step: "Domain Specification", desc: "Tailor enclosures, sensors, and power profiles for home, factory, or farm." },
      { step: "Device & Relay Engineering", desc: "Integrate environmental sensors, relays, and local/cloud safety interlocks." },
      { step: "Automation Rules & App", desc: "Configure threshold triggers, alerts, and remote control dashboards." },
      { step: "Field Deployment", desc: "On-site calibration, solar/wireless range testing, and ongoing telemetry." },
    ],
    industries: ["Smart Homes & Apartments", "Industrial Manufacturing", "Smart Agriculture", "Commercial Buildings"],
    stack: ["ESP32", "LoRa", "Solar Power", "Home Assistant", "MQTT", "Next.js", "Python"],
    faqs: [
      {
        q: "What smart home solutions do you offer?",
        a: "We offer ready-to-deploy solutions like JalTrack for smart water level monitoring and pump automation, alongside custom Home Assistant and MQTT-compatible smart devices.",
      },
      {
        q: "How do your agricultural smart devices work without grid power?",
        a: "Our Solar Agriculture IoT devices use solar panels and battery management to power soil moisture sensors, weather stations, and remote pump/valve controllers.",
      },
      {
        q: "Can industrial smart devices integrate with existing SCADA or ERP systems?",
        a: "Yes. We support standard industrial protocols including Modbus and MQTT, plus REST/WebSocket APIs built in Node.js and Python.",
      },
    ],
  },
];
