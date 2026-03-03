export interface CourseModule {
  title: string;
  items: string[];
}

export interface AudienceItem {
  title: string;
  description: string;
  icon: "GraduationCap" | "BookOpen" | "Lightbulb" | "Briefcase" | "Users" | "Rocket" | "Target" | "TrendingUp";
}

export interface Course {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  duration: string;
  format: string;
  level: string;
  fee: string;
  nextDate: string;
  heroImage: string;
  cardImage: string;
  overview: string[];
  learningObjectives: string[];
  outlineLabel: string;
  modules: CourseModule[];
  audienceLabel: string;
  audience: AudienceItem[];
  prerequisites: string[];
  teachingMethodology?: string[];
  strategicValue?: string[];
}

export const courses: Course[] = [
  {
    slug: "zero-to-one-ai-powered-domain-builder-sprint",
    title: "Zero to One: AI-Powered Domain Builder Sprint",
    shortTitle: "AI-Powered Domain Builder Sprint",
    tagline:
      "Move from concept to a live, demonstrable AI-enabled solution in one day",
    duration: "8 Hours",
    format: "In-Person Workshop",
    level: "Beginner Friendly",
    fee: "Contact for Pricing",
    nextDate: "Coming Soon",
    heroImage: "/images/hero-course-1.png",
    cardImage: "/images/card-course-1.png",
    overview: [
      "Artificial Intelligence is reshaping how value is created across industries. However, the true competitive advantage lies not in generic AI literacy, but in the ability of domain experts to transform their expertise into scalable, AI-enabled solutions.",
      "This intensive 8-hour hands-on workshop empowers postgraduate participants to move from understanding AI conceptually to building and demonstrating a working AI-powered business prototype within their own field of expertise.",
      "Using a structured Domain Builder methodology, participants will identify a high-value opportunity in their domain, design an AI-enabled solution, and build a functional prototype using no-code and low-code tools.",
      "By the end of the session, participants will have moved from zero to one — from concept to a live, demonstrable AI-enabled solution.",
    ],
    learningObjectives: [
      "Identify AI-enabled opportunities within their area of expertise",
      "Translate domain knowledge into scalable digital assets",
      "Design AI-powered workflows without coding",
      "Build functional AI applications using no-code / low-code tools",
      "Integrate automation and simple backend logic",
      "Understand basic monetisation, governance, and scaling principles",
    ],
    outlineLabel: "Course Outline",
    modules: [
      {
        title: "Module 1: Domain Opportunity Mapping",
        items: [
          "Identifying high-value problems",
          "AI capability mapping",
          "Rapid validation framework",
        ],
      },
      {
        title: "Module 2: Designing AI-Enabled Solutions",
        items: [
          "Prompt structuring for domain mastery",
          "Workflow architecture without code",
          "Leveraging AI agents in business contexts",
        ],
      },
      {
        title: "Module 3: Prototype Build Sprint",
        items: [
          "No-code AI app development",
          "Connecting automation workflows",
          "Backend logic integration",
          "Monetisation readiness",
        ],
      },
      {
        title: "Module 4: From Prototype to Launch",
        items: [
          "Governance fundamentals",
          "Security awareness",
          "Scaling considerations",
          "Live prototype demonstrations",
        ],
      },
    ],
    audienceLabel: "Who Should Attend",
    audience: [
      {
        title: "MBA Students",
        description:
          "Leverage your business acumen to create AI-enabled ventures in your area of interest.",
        icon: "GraduationCap",
      },
      {
        title: "Specialist Master's Students",
        description:
          "Transform your deep domain knowledge into scalable, AI-powered solutions.",
        icon: "BookOpen",
      },
      {
        title: "Domain Experts",
        description:
          "Explore entrepreneurship opportunities by combining your expertise with AI capabilities.",
        icon: "Lightbulb",
      },
      {
        title: "Professionals",
        description:
          "Seeking AI-enabled venture creation to stay competitive in a rapidly evolving landscape.",
        icon: "Briefcase",
      },
    ],
    prerequisites: [
      "No coding experience required.",
      "Participants should bring a domain area of interest or expertise.",
    ],
  },
  {
    slug: "master-your-domain-with-ai",
    title: "Master Your Domain with AI: From Expertise to Enterprise",
    shortTitle: "From Expertise to Enterprise",
    tagline:
      "Leverage your academic and professional mastery to design and prototype AI-powered enterprises",
    duration: "8 Hours",
    format: "In-Person Workshop",
    level: "Beginner Friendly",
    fee: "Contact for Pricing",
    nextDate: "Coming Soon",
    heroImage: "/images/hero-course-2.png",
    cardImage: "/images/card-course-2.png",
    overview: [
      "The most impactful AI ventures are built by individuals with deep domain knowledge who understand real problems at their core.",
      "This 8-hour applied workshop enables participants to leverage their academic and professional mastery to design and prototype AI-powered enterprises. Through the Master Builder framework, participants will convert their expertise into scalable AI-enabled services or products.",
      "The programme combines entrepreneurial thinking with structured AI execution, guiding participants from opportunity identification to live prototype demonstration within a single day.",
    ],
    learningObjectives: [
      "Extract monetisable value from domain expertise",
      "Architect AI-enabled services and product concepts",
      "Design automation-first business models",
      "Build AI-powered micro-solutions without coding",
      "Define monetisation and go-to-market pathways",
      "Prepare solutions for secure scaling",
    ],
    outlineLabel: "Programme Structure",
    modules: [
      {
        title: "Part 1: The Master Builder Mindset",
        items: [
          "Domain leverage vs technical leverage",
          "AI as a productivity multiplier",
          "Opportunity framing",
        ],
      },
      {
        title: "Part 2: Designing the AI Enterprise",
        items: [
          "Structuring knowledge for AI integration",
          "Designing AI-enhanced workflows",
          "Service blueprinting",
        ],
      },
      {
        title: "Part 3: Building the Venture Prototype",
        items: [
          "No-code AI application build",
          "Workflow automation",
          "Basic backend logic and monetisation preparation",
        ],
      },
      {
        title: "Part 4: Launch & Showcase",
        items: [
          "Compliance awareness",
          "Security fundamentals",
          "Scaling roadmap",
          "Live demonstrations",
        ],
      },
    ],
    audienceLabel: "Target Audience",
    audience: [
      {
        title: "MBA & Postgraduate Students",
        description:
          "Bridge academic mastery with real-world AI-enabled entrepreneurship.",
        icon: "GraduationCap",
      },
      {
        title: "Functional Specialists",
        description:
          "Apply your specialised knowledge to design AI-enhanced services.",
        icon: "Target",
      },
      {
        title: "Emerging Entrepreneurs",
        description:
          "Turn your domain insights into scalable AI-powered business ventures.",
        icon: "Rocket",
      },
      {
        title: "Transitioning Professionals",
        description:
          "Move into AI-enabled roles with confidence and practical skills.",
        icon: "TrendingUp",
      },
    ],
    prerequisites: [
      "No coding experience required.",
      "Participants should bring a domain area of interest or expertise.",
    ],
  },
  {
    slug: "build-launch-scale-ai-venture-lab",
    title: "Build, Launch, Scale: AI Venture Lab for Domain Experts",
    shortTitle: "AI Venture Lab",
    tagline:
      "An immersive lab experience where you build and demonstrate a working AI-powered product or service",
    duration: "8 Hours",
    format: "Immersive Lab",
    level: "Beginner Friendly",
    fee: "Contact for Pricing",
    nextDate: "Coming Soon",
    heroImage: "/images/hero-course-3.png",
    cardImage: "/images/card-course-3.png",
    overview: [
      "AI has lowered the technical barriers to building digital businesses. What differentiates successful ventures is the structured application of domain expertise combined with intelligent automation.",
      "This Venture Lab is an immersive 8-hour experience where participants build and demonstrate a working AI-powered product or service aligned with their field of expertise.",
      "Participants will design AI agents, automate workflows, integrate simple backend logic, and prepare their prototype for monetisation and scaling — all within a guided, applied lab environment.",
    ],
    learningObjectives: [
      "A structured AI venture creation framework",
      "A live, demonstrable AI prototype",
      "Understanding of AI-enabled business architecture",
      "Awareness of governance and security considerations",
      "Confidence to independently launch AI-enabled initiatives",
    ],
    outlineLabel: "Programme Flow",
    modules: [
      {
        title: "Phase 1: Opportunity Design",
        items: [
          "Pain point identification",
          "AI opportunity mapping",
          "Rapid validation",
        ],
      },
      {
        title: "Phase 2: AI Build Sprint",
        items: [
          "Creating AI agents",
          "Designing automation workflows",
          "Connecting services and data",
        ],
      },
      {
        title: "Phase 3: Business Integration",
        items: [
          "Monetisation readiness",
          "Payment gateway preparation principles",
          "Risk and governance fundamentals",
        ],
      },
      {
        title: "Phase 4: Demo & Scaling Roadmap",
        items: [
          "Live showcase",
          "Feedback loop",
          "Scaling pathway definition",
        ],
      },
    ],
    audienceLabel: "Who Should Attend",
    audience: [
      {
        title: "MBA & Postgraduate Students",
        description:
          "Apply your academic knowledge to build real AI-powered ventures.",
        icon: "GraduationCap",
      },
      {
        title: "Functional Specialists",
        description:
          "Transform your domain expertise into scalable digital products.",
        icon: "Target",
      },
      {
        title: "Emerging Entrepreneurs",
        description:
          "Launch your AI-enabled business with structured guidance and hands-on support.",
        icon: "Rocket",
      },
      {
        title: "Transitioning Professionals",
        description:
          "Gain practical AI venture-building skills to stay ahead in your career.",
        icon: "TrendingUp",
      },
    ],
    prerequisites: [
      "No coding experience required.",
      "Participants should bring a domain area of interest or expertise.",
    ],
    teachingMethodology: [
      "Applied lab format",
      "Guided build sessions",
      "Peer review and iteration",
      "Real-time demonstrations",
    ],
    strategicValue: [
      "Bridges academic mastery with AI-enabled entrepreneurship",
      "Positions SMU at the forefront of applied AI venture education",
      "Establishes a scalable foundation for future Master Builder tracks",
      "Differentiates from tool-based AI courses by focusing on venture creation",
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getRelatedCourses(currentSlug: string): Course[] {
  return courses.filter((c) => c.slug !== currentSlug);
}
