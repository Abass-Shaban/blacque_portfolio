/**
 * ====================================================================
 * ABASS SHABAN - PORTFOLIO CONFIGURATION
 * ====================================================================
 * Edit this file to customize your personal details, social media links,
 * projects, skills, services, and contact settings in ONE convenient place.
 * All sections automatically adapt to the information provided here.
 */

const PORTFOLIO_CONFIG = {
  // Personal & Professional Information
  personal: {
    fullName: "Abass Shaban",
    shortName: "Abass",
    tagline: "Engineering the future, one line of code at a time.",
    roles: [
      "Software Engineer",
      "Cybersecurity Enthusiast",
      "Machine Learning Practitioner",
      "Web Developer"
    ],
    experienceYears: "1 Year",
    statusBadge: "Available for Projects & Roles",
    heroIntro: "Building intelligent, secure, and innovative digital solutions through software engineering, cybersecurity, and machine learning.",
    heroBio: "I am Abass Shaban, a passionate software engineer with one year of experience in software development, cybersecurity, and machine learning. I enjoy transforming ideas into functional digital products, building modern websites, exploring intelligent systems, and understanding how to secure digital environments.",
    aboutHeading: "Beyond the Code",
    aboutBio: "I am a software engineer passionate about technology, innovation, and problem-solving. With one year of experience across software development, cybersecurity, and machine learning, I continuously explore new technologies and develop solutions that address real-world challenges.",
    email: "abassshaban9@gmail.com",
    location: "Global / Remote Available",
    profileImage: "assets/images/logo.png", // Replace with "assets/images/your-photo.jpg" anytime
    logoImage: "assets/images/logo.png"
  },

  // Social Media & Direct Contact Links
  social: {
    // Official WhatsApp Channel link
    whatsapp: {
      channelUrl: "https://whatsapp.com/channel/0029Vb94VjOLSmbSOGks4n02",
      displayTitle: "Official WhatsApp Channel",
      isConfigured: true
    },
    // Verified Social Profiles
    linkedin: "https://www.linkedin.com/in/abass-shaban-83b345336?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/Abass-Shaban",
    twitter: "https://x.com/AbassShaban_25",
    instagram: "https://www.instagram.com/sheba_abass?avpt=MWg2MHRyb21jbTJ6Yg==",
    facebook: "https://www.facebook.com/share/1CRrKF92Md",
    email: "mailto:abassshaban9@gmail.com"
  },

  // Contact Form Backend Setup
  // You can use Formspree, Web3Forms, or EmailJS.
  // By default, Formspree or Web3Forms can forward submissions straight to abassshaban9@gmail.com.
  contactService: {
    // Options: 'formspree' | 'web3forms' | 'mailto'
    serviceType: "formspree", 
    // Replace with your Formspree endpoint (e.g., 'https://formspree.io/f/xpznvgkq')
    // Get your free endpoint at https://formspree.io by entering abassshaban9@gmail.com
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID",
    // Or if using Web3Forms, enter your free access key from https://web3forms.com
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY"
  },

  // About Expertise Cards (3 Key Pillars)
  expertise: [
    {
      id: "software-development",
      title: "SOFTWARE DEVELOPMENT",
      icon: "fa-solid fa-code",
      badge: "Core Engineering",
      description: "Crafting scalable, clean, and high-performance digital applications with modern architectures and best practices.",
      points: [
        "Website development",
        "Frontend development",
        "Backend development",
        "Database management",
        "Responsive web applications"
      ]
    },
    {
      id: "cybersecurity",
      title: "CYBERSECURITY",
      icon: "fa-solid fa-shield-halved",
      badge: "Defense & Assurance",
      description: "Understanding threat vectors, designing hardened software, and implementing proactive cyber defense strategies.",
      points: [
        "Cybersecurity fundamentals",
        "Network security",
        "Secure software development",
        "Security awareness",
        "Exploring ethical hacking and vulnerability assessment"
      ]
    },
    {
      id: "machine-learning",
      title: "MACHINE LEARNING",
      icon: "fa-solid fa-brain",
      badge: "Intelligent Systems",
      description: "Harnessing data science, predictive algorithms, and AI models to engineer automated and intelligent software solutions.",
      points: [
        "Machine learning fundamentals",
        "Data analysis",
        "Predictive modelling",
        "Intelligent applications",
        "Exploring AI-powered solutions"
      ]
    }
  ],

  // Technical Skills - Organized into 4 categories with clean technology badges
  skills: {
    categories: [
      {
        id: "programming-web",
        title: "Programming & Web Development",
        icon: "fa-solid fa-laptop-code",
        description: "Modern languages, client-side frameworks, and server architectures.",
        skillsList: [
          { name: "JavaScript (ES6+)", level: "Advanced", icon: "fa-brands fa-js" },
          { name: "Python", level: "Proficient", icon: "fa-brands fa-python" },
          { name: "HTML5 & CSS3", level: "Advanced", icon: "fa-brands fa-html5" },
          { name: "React.js", level: "Intermediate", icon: "fa-brands fa-react" },
          { name: "Node.js & Express", level: "Intermediate", icon: "fa-brands fa-node-js" },
          { name: "RESTful APIs", level: "Proficient", icon: "fa-solid fa-network-wired" },
          { name: "Responsive Design", level: "Advanced", icon: "fa-solid fa-mobile-screen" },
          { name: "Git & Version Control", level: "Proficient", icon: "fa-brands fa-git-alt" }
        ]
      },
      {
        id: "cybersecurity",
        title: "Cybersecurity",
        icon: "fa-solid fa-user-shield",
        description: "Security fundamentals, protocol analysis, and vulnerability defenses.",
        skillsList: [
          { name: "Network Security Protocols", level: "Foundational", icon: "fa-solid fa-lock" },
          { name: "Secure Coding (OWASP)", level: "Practicing", icon: "fa-solid fa-shield-virus" },
          { name: "Vulnerability Assessment", level: "Exploring", icon: "fa-solid fa-bug" },
          { name: "Linux / Bash Scripting", level: "Proficient", icon: "fa-brands fa-linux" },
          { name: "Security Auditing Basics", level: "Intermediate", icon: "fa-solid fa-clipboard-check" },
          { name: "Cryptography Concepts", level: "Foundational", icon: "fa-solid fa-key" },
          { name: "Ethical Hacking Lab", level: "Hands-on", icon: "fa-solid fa-terminal" },
          { name: "Threat Identification", level: "Intermediate", icon: "fa-solid fa-eye" }
        ]
      },
      {
        id: "machine-learning",
        title: "Machine Learning & AI",
        icon: "fa-solid fa-microchip",
        description: "Data-driven algorithms, exploratory analysis, and predictive models.",
        skillsList: [
          { name: "Data Analysis & Pandas", level: "Proficient", icon: "fa-solid fa-chart-line" },
          { name: "NumPy & Scientific Math", level: "Proficient", icon: "fa-solid fa-square-root-variable" },
          { name: "Predictive Modelling", level: "Intermediate", icon: "fa-solid fa-diagram-project" },
          { name: "Scikit-Learn", level: "Intermediate", icon: "fa-solid fa-cogs" },
          { name: "Supervised Learning", level: "Core", icon: "fa-solid fa-network-wired" },
          { name: "Unsupervised Clustering", level: "Core", icon: "fa-solid fa-circle-nodes" },
          { name: "Model Evaluation & Tuning", level: "Intermediate", icon: "fa-solid fa-sliders" },
          { name: "AI Web Integration", level: "Hands-on", icon: "fa-solid fa-robot" }
        ]
      },
      {
        id: "databases-tools",
        title: "Databases & Tools",
        icon: "fa-solid fa-database",
        description: "Relational data stores, environment toolchains, and developer workflows.",
        skillsList: [
          { name: "PostgreSQL & SQL", level: "Proficient", icon: "fa-solid fa-database" },
          { name: "MySQL", level: "Proficient", icon: "fa-solid fa-server" },
          { name: "MongoDB / NoSQL", level: "Intermediate", icon: "fa-solid fa-leaf" },
          { name: "VS Code & Terminal", level: "Advanced", icon: "fa-solid fa-terminal" },
          { name: "GitHub & CI Basics", level: "Proficient", icon: "fa-brands fa-github" },
          { name: "Postman API Testing", level: "Proficient", icon: "fa-solid fa-paper-plane" },
          { name: "Docker Fundamentals", level: "Foundational", icon: "fa-brands fa-docker" },
          { name: "Vercel / Cloud Deploy", level: "Proficient", icon: "fa-solid fa-cloud" }
        ]
      }
    ]
  },

  // Projects Showcase - Featuring Abass Shaban's real GitHub repositories
  projects: [
    {
      id: "project-1",
      title: "Yassah Firm – Corporate & Legal Platform",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "A comprehensive digital web application engineered for firm operations, client intake, consultation scheduling, and high-impact corporate digital presence.",
      technologies: ["JavaScript", "HTML5/CSS3", "Responsive UI", "Client Portal", "Modern Web"],
      imageType: "web",
      accentGlow: "rgba(138, 43, 226, 0.4)",
      githubUrl: "https://github.com/Abass-Shaban/yassah-firm",
      liveUrl: "https://github.com/Abass-Shaban/yassah-firm",
      isSample: false
    },
    {
      id: "project-2",
      title: "Fashion – Modern Apparel & Style Storefront",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "A sleek, modern digital fashion storefront featuring interactive apparel catalogs, trend curation, responsive product galleries, and dynamic customer UI.",
      technologies: ["JavaScript ES6+", "HTML5/CSS3", "E-Commerce UI", "Responsive Design", "CSS Animations"],
      imageType: "web",
      accentGlow: "rgba(157, 78, 221, 0.4)",
      githubUrl: "https://github.com/Abass-Shaban/fashion",
      liveUrl: "https://github.com/Abass-Shaban/fashion",
      isSample: false
    },
    {
      id: "project-3",
      title: "Cars – Automotive Showcase & Fleet Portal",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "An interactive automotive showroom and vehicle catalog web application with dynamic car browsing, detailed vehicle specification cards, and responsive booking layouts.",
      technologies: ["JavaScript", "HTML5/CSS3", "Automotive UI", "Catalog Filtering", "Mobile-First"],
      imageType: "web",
      accentGlow: "rgba(75, 0, 130, 0.5)",
      githubUrl: "https://github.com/Abass-Shaban/cars",
      liveUrl: "https://github.com/Abass-Shaban/cars",
      isSample: false
    },
    {
      id: "project-4",
      title: "Blaque Hotel – Luxury Hospitality Experience",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "An elegant, premium hospitality web platform designed for luxury hotel reservations, suite previews, guest amenities showcases, and seamless booking inquiries.",
      technologies: ["JavaScript", "HTML5/CSS3", "Hospitality UI", "Booking Interface", "Glassmorphism"],
      imageType: "web",
      accentGlow: "rgba(138, 43, 226, 0.4)",
      githubUrl: "https://github.com/Abass-Shaban/blaque-hotel",
      liveUrl: "https://github.com/Abass-Shaban/blaque-hotel",
      isSample: false
    },
    {
      id: "project-5",
      title: "CyberShield Vulnerability Scanner",
      category: "cybersecurity",
      categoryLabel: "Cybersecurity",
      description: "An automated security reconnaissance tool engineered to scan web endpoints for OWASP Top 10 vulnerabilities, insecure headers, and open communication ports.",
      technologies: ["Python", "Network Sockets", "Bash", "Security Protocols", "Report Generator"],
      imageType: "cyber",
      accentGlow: "rgba(138, 43, 226, 0.4)",
      githubUrl: "https://github.com/Abass-Shaban",
      liveUrl: "https://github.com/Abass-Shaban",
      isSample: false
    },
    {
      id: "project-6",
      title: "NeuroPredict AI Data Platform",
      category: "machine-learning",
      categoryLabel: "Machine Learning",
      description: "An interactive predictive analytics web application that processes tabular datasets, trains classification models, and renders interactive metric visualizer charts.",
      technologies: ["Python", "Scikit-Learn", "FastAPI", "JavaScript", "Chart.js"],
      imageType: "ml",
      accentGlow: "rgba(157, 78, 221, 0.4)",
      githubUrl: "https://github.com/Abass-Shaban",
      liveUrl: "https://github.com/Abass-Shaban",
      isSample: false
    }
  ],

  // Professional Journey / Experience Timeline
  experience: {
    heading: "My Professional Journey",
    summary: {
      role: "Software Engineer / Technology Practitioner",
      duration: "1 Year of Active Practical Development",
      coreFocus: "Software Engineering, Web Development, Cybersecurity, and Machine Learning",
      narrative: "Throughout my journey as a Software Engineer, I have built practical development experience by engineering responsive websites, studying network and application security defenses, and developing predictive machine learning models. I continually advance my skill set through active coding, problem solving, and staying ahead of modern technological paradigms."
    },
    timeline: [
      {
        period: "Year 1 - Present",
        role: "Software Engineer & Security Researcher",
        scope: "Software Engineering • Web Development • Cybersecurity • ML",
        description: "Spearheaded the development of multiple full-stack websites, designed responsive user experiences, and engineered clean database schemas. Simultaneously investigated ethical cybersecurity practices and built exploratory machine learning models.",
        highlights: [
          "Engineered responsive, modern web applications from initial architecture to live deployment.",
          "Implemented robust secure coding standards based on OWASP security guidelines.",
          "Explored predictive data models and implemented algorithm pipelines in Python.",
          "Dedicated to continuous technological learning and building practical real-world solutions."
        ]
      },
      {
        period: "Foundation & Specialization",
        role: "Technology Practitioner & Developer",
        scope: "Computer Science Principles & Applied Systems",
        description: "Formed a strong foundational background in algorithm design, object-oriented programming, data structures, network communications, and database architectures.",
        highlights: [
          "Mastered core web fundamentals: modern semantic HTML5, CSS3 styling, and JavaScript logic.",
          "Acquired practical experience with relational databases and SQL query optimization.",
          "Studied network protocols, vulnerability assessment methodologies, and defensive security measures."
        ]
      }
    ]
  },

  // Services - "What I Can Do For You"
  services: [
    {
      id: "service-1",
      title: "Website Development",
      icon: "fa-solid fa-globe",
      description: "End-to-end custom website creation tailored to your objectives. High performance, clean code architecture, and seamless cross-platform reliability.",
      features: [
        "Custom frontend & backend implementation",
        "Clean, semantic and SEO-friendly code",
        "Fast loading speeds & modern performance",
        "Scalable architecture for future growth"
      ]
    },
    {
      id: "service-2",
      title: "Responsive Web Design",
      icon: "fa-solid fa-mobile-screen-button",
      description: "User-centric interface design that renders flawlessly across all devices, including ultra-wide desktop displays, laptops, tablets, and smartphones.",
      features: [
        "Mobile-first responsive layouts",
        "Modern glassmorphism and CyberTech aesthetics",
        "Interactive micro-animations & transitions",
        "Accessible, high-contrast visual hierarchy"
      ]
    },
    {
      id: "service-3",
      title: "Software Development",
      icon: "fa-solid fa-code-compare",
      description: "Reliable software engineering addressing business requirements with clean, maintainable logic, API integrations, and robust database backends.",
      features: [
        "Modular and maintainable codebases",
        "RESTful API design and third-party integration",
        "Business logic modeling & automation",
        "Testing, debugging, and continuous improvement"
      ]
    },
    {
      id: "service-4",
      title: "Cybersecurity Consultation & Awareness",
      icon: "fa-solid fa-shield-virus",
      description: "Proactive security assessments, defensive software evaluation, network vulnerability reviews, and actionable security awareness training.",
      features: [
        "Vulnerability assessment & threat surface review",
        "Secure coding practices (OWASP compliance)",
        "Authentication & authorization best practices",
        "Team security awareness and cyber hygiene"
      ]
    },
    {
      id: "service-5",
      title: "Machine Learning Solutions",
      icon: "fa-solid fa-brain",
      description: "Data-driven intelligence leveraging machine learning models to analyze metrics, detect trends, and produce actionable predictive insights.",
      features: [
        "Exploratory data analysis & statistical cleaning",
        "Supervised & unsupervised predictive modeling",
        "AI integration into functional web applications",
        "Model evaluation, tuning, and visualization"
      ]
    },
    {
      id: "service-6",
      title: "Database Design & Management",
      icon: "fa-solid fa-database",
      description: "Architecting structured, high-integrity relational and non-relational database schemas optimized for reliability, safety, and rapid retrieval.",
      features: [
        "Relational schema design (PostgreSQL / MySQL)",
        "Query optimization and indexing strategies",
        "Data validation, normalization, and security",
        "Backup, migration, and management workflows"
      ]
    }
  ]
};

// Export to window object for global browser access
if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
