export const featuredProjects = [
    {
      number: '02', icon: '🔥',
      name: 'ThermoGuard AI',
      subtitle: 'Geospatial Fire-Risk Intelligence Platform',
      category: 'AI · Geospatial · Environmental Safety',
      description: 'An AI-powered geospatial intelligence platform focused on fire-risk analysis — combining mapping and environmental data into an interactive tool for visualizing and assessing wildfire-risk conditions.',
      features: ['Geospatial Mapping', 'AI Risk Analysis', 'Environmental Data', 'Interactive Map UI'],
      stack: ['React.js', 'AI APIs', 'GIS / Mapping', 'Tailwind CSS'],
      live: 'https://thermoguard-ai.ai.studio',
      github: 'https://github.com/ashi256259/ThermoGuard-Ai'
    },
    {
      number: '01', icon: '🏙️', flagship: true,
      name: 'UrbanPulse Guardian AI',
      subtitle: 'Smart City & Urban Safety Platform',
      category: 'AI · Smart City · Urban Safety',
      description: 'A team-built smart-city safety prototype for infrastructure risk visualization and AI-assisted urban insights. Recognized with the Diversity Champion Award at SEGUE 3.0.',
      note: '₹25,000 team prize · Hackathon project',
      features: ['Smart City Concept', 'Urban Safety Monitoring', 'AI-Assisted Insights', 'Dashboard UI'],
      stack: ['React.js', 'AI APIs', 'Firebase', 'Tailwind CSS'],
      live: 'https://urbanpulse-guardian-ai.ai.studio',
      github: 'https://github.com/ashishsingh256259/Urban-Pulse'
    },
    {
      number: '03', icon: '⚡',
      name: 'FORGE',
      subtitle: 'AI Career Ecosystem',
      category: 'AI · Career Platform · Full-Stack',
      description: 'A career-development prototype with AI mentoring, skills assessment and personalized learning guidance. Recent engineering work added authenticated AI requests, server-side quotas and verified payment logic.',
      features: ['AI Mentor', 'Skill-Gap Guidance', 'Firebase Identity Verification', 'Server-side AI Quotas', 'Payment Verification'],
      stack: ['React.js', 'Express', 'MongoDB', 'Firebase', 'Claude API'],
      live: 'https://forgee-mentor.vercel.app/',
      github: 'https://github.com/ashishsingh256259/Mentor.git',
      note: 'Security upgrade merged; production payment checkout disabled pending live integration tests.', evidence: 'https://github.com/ashishsingh256259/Mentor/pull/1'
    },
    {
      number: '04', icon: '🏨',
      name: 'Hotel & Restaurant Management System',
      subtitle: 'AI-Powered Management Platform',
      category: 'AI · Full-Stack · Hospitality Tech',
      description: 'A full hotel and restaurant management system with AI integration via Google AI Studio, with a responsive prototype interface. Covers table management, menu, billing, and reservation flows through a responsive interface.',
      features: ['Table Management', 'Menu Management', 'Billing System', 'Reservation Flow', 'AI Integration'],
      stack: ['React.js', 'Gemini API', 'Google Cloud Run', 'Firebase'],
      live: 'https://hotel-restaurant.ai.studio/',
      github: 'https://github.com/ashishsingh256259/Hotel-and-Management-System.git'
    },
    {
      number: '05', icon: '🚨',
      name: 'RESQ-X',
      subtitle: 'Disaster-Response Intelligence Platform',
      category: 'AI · Disaster Response · GenAI Hackathon',
      description: 'A disaster-response intelligence platform built at Automate India 2026 — The GenAI & Blockchain Hackathon — focused on connecting citizen reports, incident data, and response coordination in one system.',
      features: ['Incident Reporting', 'Citizen-to-Response Flow', 'Live Mapping', 'Hackathon Build'],
      stack: ['React.js', 'AI APIs', 'Maps / GIS', 'Node.js'],
      live: 'https://resq-x-sage.vercel.app/',
      github: 'https://github.com/itxabhishek209-hash/RESQ-X.git',
      note: 'Built with a hackathon team — GitHub repository hosted under a teammate\u2019s account.'
    },
    {
      number: '06', icon: '📚',
      name: 'The Student OS',
      subtitle: 'Student Productivity & Visual Learning Workspace',
      category: 'Education · Productivity · Web App',
      description: 'A free student workspace for semester planning, resume building, career preparation and independent learning. The visual learning library includes subject resources and copyable AI prompts.',
      features: ['Semester Planner','Resume Builder','Visual Learning Library','AI Prompt Library','Career Preparation','Private Backup Export'],
      stack: ['HTML','CSS','JavaScript','Service Worker','Browser Storage'],
      note: 'Local-first workspace: data stays in the current browser; no account or cloud synchronization required.',
      live: 'https://the-student-os-seven.vercel.app/',
      github: 'https://github.com/ashishsingh256259/the-student-os'
    }
  ];

export const additionalProjects = [
    {
      icon: '🅿️',
      name: 'Smart Parking System',
      subtitle: 'AI-Powered Urban Parking Platform',
      description: 'A smart parking management platform with real-time slot monitoring, vehicle tracking, booking flows, and analytics dashboards, using A* pathfinding logic for intelligent slot allocation.',
      features: ['Real-Time Parking Slots', 'Vehicle Tracking', 'Parking Analytics', 'Booking System'],
      stack: ['React.js', 'Tailwind CSS', 'Express', 'MongoDB'],
      live: 'https://smart-parking-system-fawn.vercel.app/',
      github: 'https://github.com/ashishsingh256259/Smart-Parking-System.git'
    },
    {
      icon: '🎓',
      name: 'UniConnect',
      subtitle: 'Academic Communication Platform',
      description: 'A browser-based student-teacher communication prototype with notices, anonymous doubts, polls and simulated messaging. A Supabase backend upgrade is staged in a separate pull request; production integration is not yet verified.',
      features: ['Anonymous Doubts', 'Notice Board', 'Polling System', 'Role-switching Demo'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      evidence: 'https://github.com/ashishsingh256259/uniconnet/pull/2',
      live: 'https://ashishsingh256259.github.io/uniconnet/',
      github: 'https://github.com/ashishsingh256259/uniconnet.git'
    },
    {
      icon: '🧩',
      name: 'CouponDS',
      subtitle: 'DSA-Based Coupon Management System',
      description: 'A hands-on DSA project applying hash tables, stacks, and queues to a working coupon and discount management system — turning abstract data structures into something tangible.',
      features: ['Hash Table Lookup', 'Stack Undo Flow', 'Queue Simulation', 'DSA Visualization'],
      stack: ['React.js', 'JavaScript', 'Vite', 'CSS'],
      note: 'Live React dashboard with local browser storage, light/dark themes and automated engine tests.',
      evidence: 'https://github.com/ashishsingh256259/coupon_management/pull/2',
      live: 'https://couponmanagement-one.vercel.app/',
      github: 'https://github.com/ashishsingh256259/coupon_management.git'
    }
  ];

export const githubData = {
    stats: [
      { val: String(featuredProjects.length+additionalProjects.length), label: 'Showcased builds' },
      { val: String(featuredProjects.length), label: 'Featured projects' },
      { val: '1', label: 'Hackathon award' }
    ],
    repos: [
      { name: 'the-student-os', desc: 'Local-first student productivity and visual learning workspace.', lang: 'JavaScript', tags: 'Web App · Education', color: '#9ae4d6', url: 'https://github.com/ashishsingh256259/the-student-os' },
      { name: 'ThermoGuard', desc: 'Geospatial AI fire-risk intelligence platform.', lang: 'JavaScript', tags: 'React · AI APIs', color: '#f5e642', url: 'https://github.com/ashi256259/ThermoGuard-Ai' },
      { name: 'URBAN', desc: 'UrbanPulse Guardian AI — smart-city safety concept.', lang: 'JavaScript', tags: 'React · Firebase', color: '#00e5ff', url: 'https://github.com/ashishsingh256259/Urban-Pulse' },
      { name: 'Mentor (FORGE)', desc: 'AI-powered career ecosystem with mentor integration, ATS resume analysis, and recruiter dashboards.', lang: 'JavaScript', tags: 'React · Firebase', color: '#3b82f6', url: 'https://github.com/ashishsingh256259/Mentor.git' },
      { name: 'Hotel-and-Management-System', desc: 'AI-powered hotel and restaurant management platform.', lang: 'JavaScript', tags: 'React · Gemini API', color: '#8b5cf6', url: 'https://github.com/ashishsingh256259/Hotel-and-Management-System.git' },
      { name: 'Smart-Parking-System', desc: 'Real-time parking monitoring, booking and analytics platform.', lang: 'JavaScript', tags: 'React · Firebase', color: '#f5e642', url: 'https://github.com/ashishsingh256259/Smart-Parking-System.git' },
      { name: 'uniconnet', desc: 'Academic communication platform connecting students and teachers through real-time features.', lang: 'JavaScript', tags: 'React · Firebase', color: '#00e5ff', url: 'https://github.com/ashishsingh256259/uniconnet.git' },
      { name: 'coupon_management', desc: 'Interactive DSA visualization through a real coupon management system with hash tables, stacks, queues.', lang: 'JavaScript', tags: 'React · DSA', color: '#8b5cf6', url: 'https://github.com/ashishsingh256259/coupon_management.git' }
    ]
  };

export const certifications = [
    { icon: '🧠', title: 'Data Structures and Algorithms – I', issuer: 'iamneo (An NIIT Venture)', duration: '27 Jan 2026 – 04 May 2026', type: 'Certificate of Appreciation' },
    { icon: '🐍', title: 'Python Programming', issuer: 'iamneo (An NIIT Venture)', duration: '30 May 2026 – 13 Jun 2026', type: 'Certificate of Appreciation' },
    { icon: '📘', title: 'Infosys Springboard', issuer: 'Infosys', duration: 'Programming & software development fundamentals', type: 'Course Completion' },
    { icon: '🌐', title: 'Cisco Networking Academy', issuer: 'Cisco', duration: 'Networking & IT essentials', type: 'Course Completion' }
  ];

export const achievements = [
    { icon: '🏆', name: 'InnovateX-NIET 1.0 Hackathon', org: 'NIET, Greater Noida · Team: Forge · 36-hour hackathon', date: '3–4 May 2026', type: 'Certificate of Participation' },
    { icon: '🤖', name: 'Automate India 2026 — GenAI & Blockchain Hackathon', org: 'Coders Era · NIET Chapter (Pre-Online Event) · worked on RESQ-X', date: '2026', type: 'Certificate of Appreciation' },
    { icon: '🎨', name: 'Adobe University Hackathon 2026', org: 'Organized by Adobe, via Unstop', date: '9 August 2026', type: 'Certificate of Participation' },
    { icon: '🏙️', name: 'SEGUE 3.0 — Diversity Champion Award', org: 'UrbanPulse Guardian AI · Team prize ₹25,000', date: '2026', type: 'Award Winner (Team)' }
  ];


export const skills = {
  'Frontend': ['React','JavaScript','HTML','CSS','Tailwind CSS'],
  'Backend & databases': ['Node.js','Express','REST APIs','FastAPI','MongoDB','Firebase','PostgreSQL'],
  'AI & systems': ['Python','Claude API','Gemini API','YOLOv8','DSA','System design'],
  'Tools & deployment': ['Git','GitHub','Vercel','Render','Leaflet','Socket.IO']
};
export const timeline = [
  ['2025','Started B.Tech CSE (AI/ML) at NIET','Built foundations in programming, web development and data structures.'],
  ['2026','Full-stack and AI projects','Built student prototypes across urban safety, environmental intelligence, career technology and academic tools.'],
  ['2026','SEGUE 3.0 Diversity Champion Award','UrbanPulse Guardian AI team received a ₹25,000 team prize.'],
  ['2026','Machine Magnets · Outreach Coordinator','Contribute to a student technical community at NIET.'],
  ['Now','Engineering stronger systems','Improving backend security, testing, AI integration and project documentation.']
];
