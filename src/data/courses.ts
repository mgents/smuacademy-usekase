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
    slug: "zero-to-one-build-your-first-ai-powered-solution",
    title: "Zero to One: Build Your First AI-Powered Solution in a Day",
    shortTitle: "Build Your First AI-Powered Solution",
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
      "Using a structured build methodology, participants will identify a high-value opportunity in their domain, design an AI-enabled solution, and build a functional prototype using no-code and low-code tools.",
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
    slug: "work-smarter-with-ai",
    title: "Work Smarter with AI: Automate Your Tasks, Pitch Your Solution",
    shortTitle: "Work Smarter with AI",
    tagline:
      "Identify the repetitive tasks holding you back, build an AI-powered solution, and make the case for change",
    duration: "4 Weeks",
    format: "4-Week Programme",
    level: "Beginner Friendly",
    fee: "Contact for Pricing",
    nextDate: "Coming Soon",
    heroImage: "/images/hero-course-2.png",
    cardImage: "/images/card-course-2.png",
    overview: [
      "Most professionals spend a significant part of their day on tasks that are repetitive, manual, or could be handed off to an intelligent system — and most don't know where to start.",
      "This 4-week programme is built for people with a real problem at work. Over four guided weekly sessions, participants will identify which of their tasks are ripe for AI automation, design a solution, build it using no-code tools, and learn to present the efficiency gains to their team or management.",
      "The focus is not on building a startup. It's on solving something concrete: a workflow that takes too long, a series of tasks that pile up, a handoff process that keeps breaking down.",
      "By the end of the programme, participants will have a working AI-powered automation and a clear, confident way to pitch it internally.",
    ],
    learningObjectives: [
      "Identify repetitive or multi-step tasks in your work that are candidates for AI automation",
      "Map your workflow bottlenecks and prioritise which to tackle first",
      "Design a structured automation using AI tools — without writing code",
      "Build a working AI-powered solution using no-code and low-code platforms",
      "Measure and articulate efficiency gains in terms your organisation understands",
      "Present and pitch your AI solution to stakeholders to secure buy-in",
    ],
    outlineLabel: "Programme Structure",
    modules: [
      {
        title: "Week 1: Problem Discovery",
        items: [
          "Mapping your repetitive tasks and manual workflows",
          "Identifying your best automation candidate",
          "Understanding what AI can and cannot automate",
        ],
      },
      {
        title: "Week 2: Designing Your Solution",
        items: [
          "Workflow architecture and automation logic",
          "Selecting the right AI tools for your problem",
          "Designing the end-to-end solution flow",
        ],
      },
      {
        title: "Week 3: Building Your Solution",
        items: [
          "Hands-on build using no-code AI platforms",
          "Testing, iterating, and refining",
          "Connecting your automation to real work inputs and outputs",
        ],
      },
      {
        title: "Week 4: Pitching for Buy-In",
        items: [
          "Measuring and communicating efficiency gains",
          "Building the business case for your solution",
          "Live demo and stakeholder Q&A practice",
        ],
      },
    ],
    audienceLabel: "Who Should Attend",
    audience: [
      {
        title: "Working Professionals",
        description:
          "Anyone with repetitive workflows or manual processes they want to automate and improve.",
        icon: "Briefcase",
      },
      {
        title: "Team Leads & Managers",
        description:
          "People looking to drive efficiency improvements in their teams without a technical background.",
        icon: "Users",
      },
      {
        title: "MBA & Postgraduate Students",
        description:
          "Students who want practical, workplace-ready AI skills they can apply immediately.",
        icon: "GraduationCap",
      },
      {
        title: "Operations & Admin Professionals",
        description:
          "Staff managing high-volume or process-heavy tasks ready to explore smarter ways of working.",
        icon: "Target",
      },
    ],
    prerequisites: [
      "No coding experience required.",
      "Participants should come with a real task or workflow problem from their own work context.",
    ],
  },
  {
    slug: "build-launch-scale-ai-venture-lab",
    title: "Build, Launch, Scale: AI Venture Lab for Domain Experts",
    shortTitle: "AI Venture Lab",
    tagline:
      "A 13-week guided programme where you build, refine, and launch a working AI-powered product or service",
    duration: "13 Weeks",
    format: "Structured Programme",
    level: "Beginner Friendly",
    fee: "Contact for Pricing",
    nextDate: "Coming Soon",
    heroImage: "/images/hero-course-3.png",
    cardImage: "/images/card-course-3.png",
    overview: [
      "AI has lowered the technical barriers to building digital businesses. What differentiates successful ventures is the structured application of domain expertise combined with intelligent automation.",
      "This 13-week Venture Lab is a cohort-based programme where participants build and progressively refine a working AI-powered product or service aligned with their field of expertise.",
      "Each week builds on the last — from opportunity discovery and solution design, through iterative build sprints, to business integration and a final live demo. Participants benefit from guided sessions, peer review, and expert feedback throughout.",
      "By the end of the programme, participants will have a launch-ready AI-enabled venture prototype and a clear roadmap for scaling it.",
    ],
    learningObjectives: [
      "A structured AI venture creation framework applicable beyond the programme",
      "A live, demonstrable AI-powered product or service prototype",
      "Practical understanding of AI-enabled business architecture and automation",
      "Awareness of governance, security, and compliance considerations",
      "A go-to-market and scaling roadmap for their venture",
      "Confidence to independently launch and iterate on AI-enabled initiatives",
    ],
    outlineLabel: "13-Week Programme Structure",
    modules: [
      {
        title: "Weeks 1–3: Foundation & Opportunity Identification",
        items: [
          "AI landscape and domain expertise assessment",
          "Identifying and framing your venture opportunity",
          "Rapid validation and early market testing",
        ],
      },
      {
        title: "Weeks 4–6: Solution Design",
        items: [
          "Designing AI-enabled workflows and service blueprints",
          "Prototyping concepts and gathering early feedback",
          "Architecture review and design iteration",
        ],
      },
      {
        title: "Weeks 7–10: Build Sprint",
        items: [
          "No-code AI application build begins",
          "Workflow automation and backend logic integration",
          "Connecting services, data, and user-facing interfaces",
          "Refinement sprint based on peer and facilitator feedback",
        ],
      },
      {
        title: "Weeks 11–12: Business Integration & Scaling",
        items: [
          "Monetisation strategy and go-to-market planning",
          "Governance, security, and compliance fundamentals",
          "Preparing for launch and investor-style presentation",
        ],
      },
      {
        title: "Week 13: Demo Day & Scaling Roadmap",
        items: [
          "Final live showcase and pitch",
          "Structured feedback and peer review",
          "Scaling pathway definition and next steps",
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
