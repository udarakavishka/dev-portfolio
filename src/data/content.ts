import {
    Github,
    Linkedin,
    Mail,
    Laptop,
    Code,
    Globe,
    Facebook,
    Instagram,
    Stethoscope,
    MessageCircle,
    BrainCircuit,
    FileSearch,
    Database,
    Link2,
    Bus,
    SquareKanban,
    TreePalm,
    MapPinned,
    PenLine,
    Terminal,
    BriefcaseBusiness,
    type LucideIcon,
} from 'lucide-react';

export const heroData = {
    name: "Udara Nalawansa",
    roles: [
        "Associate Software Engineer @ Xaventra",
        "BSc (Hons) IT Graduate - First Class",
        "DevOps Enthusiast",
        "Full Stack Developer",
        "Software Engineer",
        "Cloud Practitioner",
        "MLOps Engineer"
    ],
    tagline: "Designing Scalable Systems Through Software, Cloud, and Automation",
    bio: "Associate Software Engineer at Xaventra and full stack developer in Sri Lanka focused on cloud infrastructure, automation, continuous delivery, and MLOps. I design resilient CI/CD pipelines, build scalable applications, deploy containerized workloads, and implement infrastructure as code with tools such as Kubernetes, Docker, Terraform, AWS, and GitHub Actions.",
    // icon = file name of the logo in public/icons/tech/
    techStack: [
        { name: 'Docker', icon: 'docker' },
        { name: 'Kubernetes', icon: 'kubernetes' },
        { name: 'AWS', icon: 'aws' },
        { name: 'Terraform', icon: 'terraform' },
        { name: 'Python', icon: 'python' },
        { name: 'ML', icon: 'ml' },
        { name: 'Jenkins', icon: 'jenkins' },
        { name: 'Linux', icon: 'linux' },
    ],
    profileImage: "/profile.jpg",
    socialLinks: [
        { icon: Github, href: 'https://github.com/udaraKavishka', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/udaranalawansa/', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:hello@udarakavishka.com', label: 'Email' },
    ]
};

interface ProjectItem {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    githubUrl?: string;
    liveUrl?: string;
    isOngoing?: boolean;
    caseStudySlug?: string;
    // Short line under the title on the home page card
    subtitle?: string;
    // Bento tile size on the home page; small when omitted
    tile?: 'large' | 'wide';
    // Domain icon drawn on the home page tile
    icon: LucideIcon;
}

export const projectsData: ProjectItem[] = [
    {
        id: 14,
        title: 'SimplyApply',
        subtitle: 'AI job application tracker',
        icon: BriefcaseBusiness,
        tile: 'wide',
        description: 'Track every job application in one place, with AI that reads job posts, tailors your CV and writes your cover letters. Paste a link, screenshot, PDF or text and an agent turns it into a job card on a pipeline board. Runs on Cloudflare Workers AI or Groq, or on Claude Code, opencode and Codex through a local bridge, with a built-in MCP server.',
        techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'TypeScript', 'TanStack Start', 'Tailwind', 'shadcn/ui', 'Cloudflare Workers AI', 'Groq', 'MCP', 'Railway'],
        liveUrl: 'https://simplyapply.udarakavishka13.workers.dev/',
        caseStudySlug: 'simplyapply',
    },
    {
        id: 12,
        title: 'Agentic Healthcare Assistant',
        subtitle: 'Hybrid RAG + SQL hospital chatbot',
        icon: Stethoscope,
        tile: 'large',
        description: 'An agentic chatbot for Nawaloka Hospitals that routes each patient question between scraped website knowledge (hybrid vector search) and a read-only SQL database of doctors, channeling schedules, and lab prices, then streams a grounded answer to a chat UI.',
        techStack: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Qdrant', 'fastembed', 'SQLite', 'sqlglot', 'Playwright', 'uv'],
        githubUrl: 'https://github.com/udaraKavishka/Agentic-Healthcare-Assistant',
        caseStudySlug: 'agentic-healthcare-assistant',
    },
    {
        id: 11,
        title: 'WhatsApp AI Chatbot',
        subtitle: 'Workspace bot on the WhatsApp Cloud API',
        icon: MessageCircle,
        tile: 'wide',
        description: 'A WhatsApp Cloud API webhook integration backed by a swappable AI chat backend, with signature validation, idempotency checks, and a local Gemini shim for development. Built to be reusable as a chatbot template for any business.',
        techStack: ['Python', 'WhatsApp Cloud API', 'Meta Webhooks', 'Shell'],
        githubUrl: 'https://github.com/udaraKavishka/whatsapp-ai-bot',
        caseStudySlug: 'whatsapp-ai-chatbot',
    },
    {
        id: 4,
        title: 'ParaWrite',
        subtitle: 'Sentence-by-sentence paraphrasing tool',
        icon: PenLine,
        tile: 'wide',
        description: 'A text paraphrasing tool that enables sentence by sentence editing with efficient processing and a clean, user friendly interface for improving written content.',
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'Python', 'Flask', 'Supabase'],
        githubUrl: 'https://github.com/udaraKavishka/ParaWrite',
        liveUrl: 'https://parawrite.udarakavishka.com',
        caseStudySlug: 'parawrite',
    },
    {
        id: 13,
        title: 'DocMind',
        subtitle: 'Local agentic RAG over Sinhala, Tamil and English documents',
        icon: FileSearch,
        description: 'A fully local RAG system. Drop a file in a watched folder and ask questions about it. OCR handles scanned Sinhala, Tamil and English pages, hybrid search with reranking finds the context, and a LangGraph loop plans, answers and checks itself.',
        techStack: ['Python', 'Go', 'LangGraph', 'Ollama', 'ChromaDB', 'Streamlit', 'Tesseract'],
        githubUrl: 'https://github.com/udaraKavishka/Local-OCR-RAG',
        caseStudySlug: 'docmind',
    },
    {
        id: 2,
        title: 'URL Shortener',
        subtitle: 'Go, Gin and Redis',
        icon: Link2,
        description: 'A simple and fast URL shortening service built with Go, Gin, and Redis. This project provides endpoints for generating short links and redirecting to the original URLs.',
        techStack: ['Go', 'Gin Web Framework', 'Redis', 'Docker'],
        githubUrl: 'https://github.com/udaraKavishka/URL-Shortner',
        caseStudySlug: 'url-shortener-go',
    },
    {
        id: 6,
        title: 'TrackNGo',
        subtitle: 'Real-time bus tracking',
        icon: Bus,
        description: 'A public transportation solution providing real time bus tracking, route guidance, fare estimation, and lost and found management to enhance commuter convenience and safety.',
        techStack: ['MongoDB', "Express.js", 'React', 'Node.js', 'Socket.io', 'JavaScript', 'Mongoose', 'JWT'],
        githubUrl: 'https://github.com/TrackNGo',
        caseStudySlug: 'trackngo',
    },
    {
        id: 1,
        title: 'TaskFlow',
        subtitle: 'Task management system (MERN stack)',
        icon: SquareKanban,
        tile: 'wide',
        description: 'Taskflow is an efficient and user-friendly task management system designed to help individuals and teams organize, track, and manage their tasks seamlessly.',
        techStack: ['Node.js', 'Express.js', 'MongoDB', 'React', 'Redux', 'Material UI', 'JWT',],
        githubUrl: 'https://github.com/udaraKavishka/IT22242024taskflow',
        caseStudySlug: 'taskflow',
    },
    {
        id: 5,
        title: 'Flask CRUD API',
        subtitle: 'Docker, Postgres and CI health checks',
        icon: Database,
        tile: 'wide',
        description: 'Built a containerized CRUD REST API for user management using Flask and SQLAlchemy, with Postgres persistence via Docker Compose and automated CI health/E2E checks.',
        techStack: ['Python', "Flask", 'Flask-SQLAlchemy', 'PostgreSQL', 'Docker', 'Docker Compose', 'GitHub Actions'],
        githubUrl: 'https://github.com/udaraKavishka/flask-crud-api',
        caseStudySlug: 'flask-crud-api',
    },
    {
        id: 7,
        title: 'CeylonRoots',
        subtitle: 'Sri Lankan travel platform',
        icon: TreePalm,
        description: "A travel platform that showcases Sri Lanka's cultural heritage while offering features like itinerary customization, bookings, and customer support with smooth frontend and backend integration.",
        techStack: ['Next.js', 'React', 'Spring Boot', 'Java', 'MySQL', 'Tailwind'],
        githubUrl: 'https://github.com/udaraKavishka/CeylonRoots',
        caseStudySlug: 'ceylonroots',
    },
    {
        id: 9,
        title: 'Efficient Campus Navigation',
        subtitle: 'Smart shortest path system for University of Vavuniya',
        icon: MapPinned,
        description: 'A smart navigation system for the University of Vavuniya campus that predicts travel times and computes the shortest paths, enhancing efficiency for students, staff, and visitors. I was in charge of the prediction model.',
        techStack: ['Python', 'Pandas', 'NumPy', 'scikit-learn (Random Forest)', 'NetworkX', 'Tkinter', 'Pillow (PIL)', 'Dijkstra Algorithm'],
        githubUrl: 'https://github.com/DilmyPerera/Efficient-Campus-Navigation',
        caseStudySlug: 'campus-navigation',
    },
    {
        id: 3,
        title: 'Production-Ready RAG API',
        subtitle: 'DevOps and AI with a local LLM',
        icon: BrainCircuit,
        tile: 'wide',
        description: 'DevOps and AI project implementing a RAG-based API with FastAPI and a local LLM. Designed to evolve into a production-ready system with Docker, Kubernetes, and automated workflows.',
        techStack: ['FastAPI', 'Kubernetes', 'ChromaDB', 'Ollama', 'TinyLlama', 'Swagger UI', 'Docker'],
        githubUrl: 'https://github.com/udaraKavishka/devops-ai-rag-api',
        caseStudySlug: 'devops-ai-rag-api',
        // isOngoing: true
    },
    {
        id: 8,
        title: 'Portfolio Website',
        subtitle: 'This site, on Next.js and Cloudflare Workers',
        icon: Terminal,
        description: 'A modern, professional portfolio website showcasing my skills, projects, and experience as a DevOps engineer, built with Next.js and deployed on Cloudflare Workers.',
        techStack: ['Next.js', 'React', 'TypeScript', 'CSS Modules', 'Cloudflare Workers'],
        githubUrl: 'https://github.com/udaraKavishka/dev-portfolio',
        liveUrl: 'https://udarakavishka.com',
        caseStudySlug: 'portfolio-website',
    },
    // {
    //     id: 11,
    //     title: 'Predictive Kubernetes Autoscaler with Continual Learning',
    //     description: 'Adaptive CPU autoscaling for Kubernetes CI/CD workloads using a hybrid LSTM+MLP forecasting model with Elastic Weight Consolidation and Experience Replay, so the model keeps adapting to non-stationary workloads without forgetting past patterns.',
    //     techStack: ['Python', 'PyTorch', 'LSTM', 'Kubernetes', 'Prometheus', 'Grafana'],
    //     githubUrl: 'https://github.com/udaraKavishka/predictive-k8s-autoscaler',
    //     isOngoing: true,
    // },
];

interface SkillItem {
    name: string;
    // Key on the stack.yaml line in the Tech Stack section
    category: string;
    // File name of the logo in public/icons/tech/
    icon?: string;
}

export const skillsData: SkillItem[] = [
    { name: 'AWS', category: 'cloud_devops', icon: 'aws' },
    { name: 'GCP', category: 'cloud_devops', icon: 'googlecloud' },
    { name: 'Docker', category: 'cloud_devops', icon: 'docker' },
    { name: 'Docker Compose', category: 'cloud_devops', icon: 'docker' },
    { name: 'Podman', category: 'cloud_devops', icon: 'podman' },
    { name: 'Kubernetes', category: 'cloud_devops', icon: 'kubernetes' },
    { name: 'Vercel', category: 'cloud_devops', icon: 'vercel' },
    { name: 'GitHub Actions', category: 'cloud_devops', icon: 'githubactions' },
    { name: 'Jenkins', category: 'cloud_devops', icon: 'jenkins' },
    { name: 'SonarQube', category: 'cloud_devops', icon: 'sonarqubeserver' },
    { name: 'GitLab CI', category: 'cloud_devops', icon: 'gitlab' },
    { name: 'ArgoCD', category: 'cloud_devops', icon: 'argo' },
    { name: 'Terraform', category: 'cloud_devops', icon: 'terraform' },
    { name: 'Ansible', category: 'cloud_devops', icon: 'ansible' },
    { name: 'Prometheus', category: 'cloud_devops', icon: 'prometheus' },
    { name: 'Grafana', category: 'cloud_devops', icon: 'grafana' },
    { name: 'ELK Stack', category: 'cloud_devops', icon: 'elasticsearch' },
    { name: 'Sentry', category: 'cloud_devops', icon: 'sentry' },

    { name: 'PyTorch', category: 'ai_ml', icon: 'pytorch' },
    { name: 'scikit-learn', category: 'ai_ml', icon: 'scikitlearn' },
    { name: 'Pandas', category: 'ai_ml', icon: 'pandas' },
    { name: 'NumPy', category: 'ai_ml', icon: 'numpy' },
    { name: 'MLP', category: 'ai_ml' },
    { name: 'MLOps', category: 'ai_ml', icon: 'ml' },
    { name: 'RAG', category: 'ai_ml' },
    { name: 'ChromaDB', category: 'ai_ml' },
    { name: 'Ollama', category: 'ai_ml', icon: 'ollama' },

    { name: 'Python', category: 'languages', icon: 'python' },
    { name: 'Go', category: 'languages', icon: 'go' },
    { name: 'TypeScript', category: 'languages', icon: 'typescript' },
    { name: 'JavaScript', category: 'languages', icon: 'javascript' },
    { name: 'Java', category: 'languages', icon: 'openjdk' },
    { name: 'Bash', category: 'languages', icon: 'gnubash' },

    { name: 'React.js', category: 'frontend', icon: 'react' },
    { name: 'Next.js', category: 'frontend', icon: 'nextdotjs' },
    { name: 'React Native', category: 'frontend', icon: 'react' },
    { name: 'TailwindCSS', category: 'frontend', icon: 'tailwindcss' },
    { name: 'TanStack Query', category: 'frontend', icon: 'reactquery' },
    { name: 'shadcn/ui', category: 'frontend', icon: 'shadcnui' },
    { name: 'React Hook Form', category: 'frontend', icon: 'reacthookform' },
    { name: 'Zod', category: 'frontend', icon: 'zod' },
    { name: 'HTML', category: 'frontend', icon: 'html5' },

    { name: 'FastAPI', category: 'backend_data', icon: 'fastapi' },
    { name: 'Flask', category: 'backend_data', icon: 'flask' },
    { name: 'Node.js', category: 'backend_data', icon: 'nodedotjs' },
    { name: 'Express.js', category: 'backend_data', icon: 'express' },
    { name: 'Spring Boot', category: 'backend_data', icon: 'springboot' },
    { name: 'SQLAlchemy', category: 'backend_data', icon: 'sqlalchemy' },
    { name: 'Alembic', category: 'backend_data' },
    { name: 'Pydantic', category: 'backend_data', icon: 'pydantic' },
    { name: 'REST APIs', category: 'backend_data' },
    { name: 'PostgreSQL', category: 'backend_data', icon: 'postgresql' },
    { name: 'MySQL', category: 'backend_data', icon: 'mysql' },
    { name: 'MongoDB', category: 'backend_data', icon: 'mongodb' },

    { name: 'Git', category: 'tools', icon: 'git' },
    { name: 'GitHub', category: 'tools', icon: 'github' },
    { name: 'Linux', category: 'tools', icon: 'linux' },
    { name: 'Claude Code', category: 'tools', icon: 'claude' },
    { name: 'MCP', category: 'tools', icon: 'modelcontextprotocol' },
    { name: 'Postman', category: 'tools', icon: 'postman' },
    { name: 'OpenAPI', category: 'tools', icon: 'openapiinitiative' },
    { name: 'Figma', category: 'tools', icon: 'figma' },
    { name: 'Huly', category: 'tools' },
    { name: 'Trello', category: 'tools', icon: 'trello' },
];

interface ExperienceItem {
    role: string;
    company: string;
    period: string;
    description?: string;
    highlights?: string[];
    link?: string;
    // Product worked on; its name inside the description becomes a link
    product?: { name: string; url: string };
    // Short tech chips shown under the entry in the Journey section
    tags?: string[];
}

export const experienceData: ExperienceItem[] = [
    {
        role: 'Associate Software Engineer',
        company: 'Xaventra (Private) Limited, Colombo',
        period: 'Feb 2026 - Present',
        link: 'https://xaventra.com',
        product: { name: 'BizAdvisor', url: 'https://bizadvisor.lk' },
        description: 'Full stack engineer on BizAdvisor, a company secretarial and business compliance platform, owning features from the database to the UI.',
        highlights: [
            'Built across four codebases. A Flask admin CRM, a FastAPI backend, and a Next.js client portal and marketing site.',
            'Shipped features end to end. From PostgreSQL schema and Alembic migrations to API and UI, deployed through GitHub Actions.',
            'Kept frontend and backend in sync. OpenAPI-driven development, so the generated TypeScript client always matches the API contract.',
            'Integrated AI and messaging. WhatsApp Business API chatbots, email services, and RAG-based AI features inside the platform.',
            'Owned production issues. Traced bugs through logs, database, and APIs, fixed root causes, and monitored with Sentry.',
            'Took initiative beyond my role. In an SME, stepped in wherever the platform needed and proposed improvements that moved the company forward.',
            'Mentored interns. Guided them through the codebase, workflow, and code reviews as a proactive team player.',
        ],
        tags: ['Flask', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Alembic', 'GitHub Actions'],
    },
];

interface EducationMediaItem {
    title: string;
    src: string;
}

interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    description?: string;
    media?: EducationMediaItem[];
}

export const educationData: EducationItem[] = [
    {
        degree: 'Bachelor of Science Honours in Information Technology - First Class',
        institution: 'University of Jaffna (former Vavuniya Campus, now University of Vavuniya)',
        period: 'Oct 2022 – Oct 2026',
        description: 'Completed with First Class Honours and a GPA of 3.75. Focused on software engineering, cloud computing, distributed systems, and machine learning. Actively involved in various technical projects and leadership roles.',
        media: [
            { title: 'Hackaday 2023', src: '/education/university-of-vavuniya/hackaday-2023.jpg' },
            { title: 'ZeroPlastic Trail Vanni Walk 2023', src: '/education/university-of-vavuniya/zeroplastic-trail-vanni-walk-2023.jpg' },
            { title: 'Lent Program 2023', src: '/education/university-of-vavuniya/lent-program-2023.jpg' },
            { title: 'Chief Editor Appointment, Leo Club of University of Vavuniya', src: '/education/university-of-vavuniya/leo-club-chief-editor-appointment.jpg' },
            { title: 'Basketball Team, Applied Science', src: '/education/university-of-vavuniya/basketball-team-applied-science.jpg' },
            { title: 'Hanthana Batch Expedition', src: '/education/university-of-vavuniya/hanthana-batch-expedition.jpg' },
            { title: 'Inter University Basketball Championship 2024', src: '/education/university-of-vavuniya/inter-university-basketball-championship-2024.jpg' },
            { title: 'FARS 2024 Annual Research Session', src: '/education/university-of-vavuniya/fars-2024-annual-research-session.jpg' },
            { title: 'IEEEXtreme 2024', src: '/education/university-of-vavuniya/ieeextreme-2024.jpg' },
            { title: 'Christian Society AGM 2024', src: '/education/university-of-vavuniya/christian-society-agm-2024.jpg' },
            { title: 'Christian Society AGM 2024, Appointed as Second Editor', src: '/education/university-of-vavuniya/christian-society-agm-2024-second-editor.jpg' },
            { title: "Christmas Get-Together 2024, Sri Lanka University Catholic Students' Movement (SLUCSM)", src: '/education/university-of-vavuniya/slucsm-christmas-get-together-2024.jpg' },
            { title: "Leadership Forum 2024, Sri Lanka University Catholic Students' Movement (SLUCSM)", src: '/education/university-of-vavuniya/slucsm-leadership-forum-2024.jpg' },
            { title: 'Harmony Fest 2025, Representing Christian Society', src: '/education/university-of-vavuniya/harmony-fest-2025.jpg' },
            { title: 'Renewed Hearts Lent Program 2025, Christian Society of University of Vavuniya', src: '/education/university-of-vavuniya/renewed-hearts-lent-program-2025.jpg' },
            { title: "Lent Program 2025, Sri Lanka University Catholic Students' Movement (SLUCSM)", src: '/education/university-of-vavuniya/slucsm-lent-program-2025.jpg' },
            { title: 'DevSprint 2025, IEEE Student Branch in collaboration with GitHub Education and WSO2', src: '/education/university-of-vavuniya/devsprint-2025.jpg' },
            { title: "National Seminar 2025, Sri Lanka University Catholic Students' Movement (SLUCSM)", src: '/education/university-of-vavuniya/slucsm-national-seminar-2025.jpg' },
            { title: 'Annual Charity, Christian Society of University of Vavuniya', src: '/education/university-of-vavuniya/christian-society-annual-charity.jpg' },
            { title: 'National Transformative Leadership (NTL) Program by International Movement of Catholic Students (IMCS) Pax Romana Asia-Pacific', src: '/education/university-of-vavuniya/imcs-national-transformative-leadership-program.jpg' },
            { title: "Annual General Meeting 2025, Sri Lanka University Catholic Students' Movement (SLUCSM)", src: '/education/university-of-vavuniya/slucsm-agm-2025.jpg' },
            { title: 'BSc IT (Hons) Final Year, Final Batch Photo of University Life', src: '/education/university-of-vavuniya/final-year-batch-photo.jpg' },
        ],
    },
    {
        degree: 'School Education',
        institution: 'St. Joseph\'s College, Colombo 10',
        period: '2005 – 2020',
        description: 'Completed Advanced Level examination in Commerce stream with strong foundation in statistics.',
    },
];

interface ResearchItem {
    title: string;
    focus: string;
    institution: string;
    period: string;
    highlights: string[];
    // Short tech chips shown on the home page research card
    tags?: string[];
    // Detail page at /research/<slug>, content in research/<slug>.mdx
    slug: string;
    // Cover image shown on the home page card and the detail page
    cover: string;
    // Where the paper was presented / published, shown on the home page card
    publication?: string;
    // Conference photos, shown as a strip on the home page card
    media?: EducationMediaItem[];
}

export const researchData: ResearchItem[] = [
    {
        title: 'Undergraduate Research (BSc Hons IT)',
        focus: 'Adaptive CPU auto-scaling using hybrid neural networks and continual learning in Kubernetes orchestration',
        institution: 'University of Jaffna (former Vavuniya Campus, now University of Vavuniya)',
        period: '2025 - 2026',
        highlights: [
            'Built a hybrid LSTM and MLP CPU demand forecasting model with continual learning through Elastic Weight Consolidation and Experience Replay, trained on the Alibaba cluster trace.',
            'Deployed and managed a controlled Kubernetes test environment and benchmarked the predictive autoscaler against the standard Horizontal Pod Autoscaler using a Prometheus based evidence pipeline.',
            'Analyzed cluster behaviour and resource utilization patterns to improve scaling efficiency.',
        ],
        tags: ['TensorFlow', 'LSTM', 'MLP', 'Continual learning', 'Kubernetes', 'Prometheus'],
        slug: 'adaptive-cpu-autoscaling',
        // Home card image, sized to the card's cover box; the research page keeps cover.png
        cover: '/research/adaptive-cpu-autoscaling/card.png',
        publication: 'Presented and published at the 11th International Conference on Advances in Technology and Computing (ICATC) 2026, Faculty of Computing and Technology, University of Kelaniya, 3 Dec 2026.',
        media: [
            { title: 'Presenting the paper at ICATC 2026, University of Kelaniya', src: '/research/adaptive-cpu-autoscaling/icatc-2026-title-slide.jpg' },
            { title: 'Presenting the background to the ICATC 2026 session panel', src: '/research/adaptive-cpu-autoscaling/icatc-2026-presenting.jpg' },
            { title: 'ICATC 2026 presenter badge and conference pack', src: '/research/adaptive-cpu-autoscaling/icatc-2026-presenter-badge.jpg' },
            { title: 'ICATC 2026 certificate of presentation', src: '/research/adaptive-cpu-autoscaling/icatc-2026-certificate.jpg' },
        ],
    },
];

interface ClubItem {
    name: string;
    role: string;
    // Where the club sits, shown as a small label on the card
    scope: 'University' | 'School';
    description?: string;
}

export const clubsData: ClubItem[] = [
    { 
        name: 'Interact: Rotary Sponsored Club', 
        role: 'Member',
        scope: 'School',
        description: 'Participated in community service initiatives and youth development programs.'
    },
    { 
        name: 'General Knowledge Club of St Josephs College', 
        role: 'Board Member',
        scope: 'School',
        description: 'Organized debates, quizzes, and knowledge-sharing sessions for students.'
    },
    { 
        name: 'Commerce Union of St Josephs College', 
        role: 'Member',
        scope: 'School',
        description: 'Engaged in business-related activities and entrepreneurship events.'
    },
    { 
        name: 'Christian Society, University of Vavuniya', 
        role: 'President',
        scope: 'University',
        description: 'Led spiritual activities and community outreach programs for the university.'
    },
    { 
        name: "Sri Lanka University Catholic Students' Movement (SLUCSM)", 
        role: 'Committee Member, University of Vavuniya Representative',
        scope: 'University',
        description: 'Represented the university in national-level religious and social activities.'
    },
    { 
        name: 'ZeroPlastic Movement of University of Vavuniya', 
        role: 'Member',
        scope: 'University',
        description: 'Promoted environmental sustainability and plastic-free initiatives on campus.'
    },
    { 
        name: 'IEEE Student Branch of University of Vavuniya', 
        role: 'Member',
        scope: 'University',
        description: 'Participated in technical workshops, hackathons, and IEEE-sponsored events.'
    },
    { 
        name: 'ITCS | Information Technology & Computing Society', 
        role: 'Member',
        scope: 'University',
        description: 'Contributed to IT-related events, workshops, and student projects.'
    },
    { 
        name: 'AIESEC in University of Vavuniya', 
        role: 'Committee Member',
        scope: 'University',
        description: 'Contributed in designing posts and Flyers.'
    },
    { 
        name: 'Leo Club of University of Vavuniya', 
        role: 'Chief Editor',
        scope: 'University',
        description: 'Managed content creation and publication for club newsletters and Flyer materials.'
    },
    {
        name: 'Basketball, University of Vavuniya',
        role: 'University Colours',
        scope: 'University',
        description: 'Awarded University Colours in 2024 for outstanding performance. Played for the Applied Science team and at the Inter University Basketball Championship 2024.'
    },
];

interface CertificateItem {
    title: string;
    issuer: string;
    date?: string;
    description?: string;
    link?: string;
}

export const certificatesData: CertificateItem[] = [
    {
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: 'Expected 2026',
        description: 'Foundation-level understanding of AWS Cloud services and architecture.',
        link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/'
    },
    {
        title: 'Docker & Kubernetes: The Complete Guide',
        issuer: 'Udemy',
        date: '2024',
        description: 'Comprehensive training in container orchestration and deployment strategies.',
        link: 'https://www.udemy.com/certificate/example123/'
    },
    {
        title: 'DevOps Fundamentals',
        issuer: 'Linux Foundation',
        date: '2024',
        description: 'Core concepts of DevOps practices, CI/CD pipelines, and automation.',
        link: 'https://www.linuxfoundation.org/'
    },
];

export const achievementsData: CertificateItem[] = [
    {
        title: 'Best Final Year Project Nominee',
        issuer: 'University of Vavuniya',
        date: '2025',
        description: 'Nominated for the innovative smart campus navigation system using machine learning.',
        link: 'https://github.com/DilmyPerera/Efficient-Campus-Navigation'
    },
    {
        title: 'Hackathon Winner - CodeFest 2024',
        issuer: 'IEEE Student Branch',
        date: '2024',
        description: 'First place in university-level hackathon for building a real-time collaboration tool.',
    },
    {
        title: 'Top Contributor - Open Source',
        issuer: 'GitHub',
        date: '2024',
        description: 'Recognized for significant contributions to open-source DevOps projects.',
        link: 'https://github.com/udaraKavishka'
    },
];
export const setupData = [
    {
        title: 'Hardware',
        icon: Laptop,
        items: [
            { name: 'Laptop', value: 'Aspire A515-56 (i3-1115G4, 12GB RAM, 512GB SSD, 1TB HDD)' },
            { name: 'Smartphone', value: 'Pixel 5' },
            { name: 'External HDD', value: 'WD External HDD 500GB' },
        ],
    },
    {
        title: 'Software & Tools',
        icon: Code,
        items: [
            { name: 'Operating System', value: 'Omarchy 3.2.2 (Linux 6.17.8-arch1-1)' },
            { name: 'Shell', value: 'fish' },
            { name: 'Prompt', value: 'Starship' },
            { name: 'IDE', value: 'Visual Studio Code' },
            { name: 'VS Code Theme', value: 'Dark+' },
            { name: 'AI Pair Programmer', value: 'Claude Code' },
            { name: 'Git Hosting', value: 'GitHub, GitLab' },
            { name: 'Hosting', value: 'Vercel, Netlify' },
            { name: 'API Testing', value: 'Insomnia, Postman' },
            { name: 'CDN', value: 'Cloudflare' },
            { name: 'Prototyping', value: 'Figma' },
            { name: 'Illustrations', value: 'unDraw' },
        ],
    },
    {
        title: 'Services & Apps',
        icon: Globe,
        items: [
            { name: 'Music', value: 'Spotify, YouTube Music' },
            { name: 'Password Manager', value: 'Bitwarden' },
            { name: '2FA', value: 'Ente Auth' },
            { name: 'Main Browser', value: 'Zen Browser' },
            { name: 'Secondary Browser', value: 'Firefox' },
            { name: 'Ad Blocker', value: 'uBlock Origin' },
            { name: 'Messaging + Cloud Storage', value: 'Telegram, WhatsApp' },
            { name: 'Media Server', value: 'Jellyfin' },
            { name: 'Note Taking', value: 'Obsidian' },
        ],
    },
];

export const contactData = {
    socialLinks: [
        { icon: Github, href: 'https://github.com/udaraKavishka', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/udaranalawansa/', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:hello@udarakavishka.com', label: 'Email' },
        { icon: Facebook, href: 'https://web.facebook.com/udara.nalawansa/', label: 'Facebook' },
        { icon: Instagram, href: 'https://instagram.com/_udara27', label: 'Instagram' },
    ]
};
