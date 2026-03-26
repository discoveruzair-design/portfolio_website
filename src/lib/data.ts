export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  role: string;
  timeline: string;
  tools: string[];
  problem: string;
  process: string;
  solution: string;
  learnings: string[];
  image: string;
  color: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: 'rise-up-kings',
    title: 'Rise Up Kings',
    category: 'Mobile & Web Application',
    description: 'A comprehensive faith-based ecosystem for entrepreneurs, integrating goal tracking (Faith, Family, Fitness, Finance), community engagement, and a curated content vault across mobile and web platforms.',
    role: 'Lead UI/UX Designer',
    timeline: '2024',
    tools: ['Figma', 'React Native', 'Node.js', 'Firebase', 'Design System'],
    problem: 'Rise Up Kings originally offered a powerful live-event experience but lacked a unified digital platform, resulting in disconnected mobile/web touchpoints and low post-event retention.',
    process: 'Led the complete UX strategy and design lifecycle, from user research and stakeholder alignment to creating a scalable design system and shipping high-fidelity prototypes for cross-platform deployment.',
    solution: 'Transformed the user experience by building a seamless ecosystem that integrates gamified goal tracking, real-time progress analytics, and a premium content vault to drive holistic growth and 30%+ retention.',
    learnings: [
      'Gamification logic like streaks and badges is key for habit-forming apps.',
      'Designing for niche spiritual communities requires deep cultural and psychological empathy.',
      'Iterative KPI analysis from MVP stage ensures alignment with business growth goals.',
    ],
    image: '/Rise-Up-Kings.png',
    color: 'from-amber-600 to-orange-700',
    link: 'https://www.behance.net/uzairsultan2', // Placeholder - Update with specific link later
  },
  {
    slug: 'capitex-hr',
    title: 'Capitex HR',
    category: 'HR Management System',
    description: 'A comprehensive Human Resource web application designed to streamline workforce management and organizational workflows.',
    role: 'UI UX Designer',
    timeline: '2023',
    tools: ['Figma', 'Adobe Illustrator'],
    problem: 'Legacy HR systems were often complex, non-responsive, and difficult for employees to navigate, leading to poor engagement and inefficient administrative processes.',
    process: 'Analyzed HR workflows, conducted user journey mapping for both admins and employees, and created high-fidelity interactive prototypes to validate the modular dashboard design.',
    solution: 'Designed a centralized SaaS platform with a clean dashboard, attendance tracking, and performance management tools, resulting in a 30% increase in HR operational efficiency.',
    learnings: [
      'Data visualization is key for HR analytics',
      'Role-based access requires careful permission mapping',
      'Simplifying complex forms improves data entry accuracy',
    ],
    image: '/HR Managment App.png',
    color: 'from-blue-500 to-cyan-600',
    link: 'https://www.behance.net/gallery/222068897/CapitexHR',
  },
  {
    slug: 'ubl-bank-web-app',
    title: 'UBL Bank Web App',
    category: 'Banking Application',
    description: 'A cutting-edge digital banking platform designed to provide a secure, intuitive, and seamless financial experience for modern users.',
    role: 'UI/UX Designer',
    timeline: '2024',
    tools: ['Figma', 'Adobe Illustrator'],
    problem: 'Traditional banking interfaces often feel dated and overwhelming, making it difficult for users to manage their finances quickly and securely across different devices.',
    process: 'Conducted extensive research on banking user behaviors, designed modular components for scalability, and created high-fidelity prototypes for a personalized banking dashboard.',
    solution: 'Developed a high-end web application with a sleek dark/light mode, real-time transaction tracking, and goal-based savings features that simplified the complex banking experience.',
    learnings: [
      'Security and trust are paramount in Fintech design',
      'Micro-interactions significantly enhance the user journey',
      'Cross-platform consistency is vital for brand loyalty',
    ],
    image: '/UBL BANK APP.png',
    color: 'from-blue-700 to-blue-900',
    link: 'https://www.behance.net/gallery/219199605/UBL-Web-App',
  },
  {
    slug: 'crypto-website',
    title: 'Crypto Website',
    category: 'Web Application',
    description: 'A modern and secure cryptocurrency platform designed to simplify digital asset investment and portfolio management.',
    role: 'UI/UX Designer',
    timeline: '2024',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    problem: 'The crypto space is often seen as complex and intimidating for new investors, with fragmented data and confusing user interfaces across many existing platforms.',
    process: 'Researching crypto market trends, creating a dark-themed visual language that conveys trust and technology, and designing a grid-based dashboard for clear data visualization.',
    solution: 'Designed "Ax Bull", a clean and simplified crypto website that features real-time market data, easy-to-read charts, and a streamlined onboarding process for new users.',
    learnings: [
      'Visual hierarchy is crucial for complex data sets',
      'Dark mode enhances the high-tech feel of financial products',
      'Trust-building elements like clear typography are essential in crypto',
    ],
    image: '/Crypto website.png',
    color: 'from-slate-800 to-slate-950',
    link: 'https://www.behance.net/gallery/220326467/AX-Bull',
  },
];

export const personalInfo = {
  name: 'Muhammad Uzair Sultan',
  role: 'UI/UX Lead | Senior Product Designer',
  subtitle: 'UI/UX Lead with 5+ years of professional experience designing, scaling, and delivering user-centered digital products across mobile and web platforms.',
  email: 'discoveruzair@gmail.com',
  location: 'Karachi, Pakistan',
  phone: '+92 333 3898307',
  bio: 'Proven expertise in product UX, design systems, and design leadership, with a strong record of collaborating with cross-functional teams to align user needs with business goals. Actively adopting AI-assisted design workflows to accelerate productivity while focusing more deeply on complex UX challenges, systems thinking, and product strategy.',
  philosophy: 'My approach combines user-first thinking, clear interaction design, and tight product-engineering collaboration to ship polished experiences quickly and consistently.',
  skills: [
    'UX Design',
    'UI Design',
    'Product Design',
    'Interaction Design',
    'Visual Design',
    'Wireframing',
    'Prototyping',
    'User Research',
    'User Flows',
    'Information Architecture',
    'Design Systems',
    'Usability Testing',
    'Figma',
    'FigJam',
    'Adobe Creative Suite',
    'ProtoPie'
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/muhammad-uzair-sultan12/',
    behance: 'https://behance.net/uzairsultan2',
  },
};

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'TekRevol',
    role: 'UI/UX Lead',
    location: 'Karachi, Pakistan',
    startDate: 'Aug 2025',
    endDate: 'Present',
    description: 'Leading end-to-end UX/UI strategy for multiple mobile and web products.',
    highlights: [
      'Leading end-to-end UX/UI strategy for multiple mobile and web products.',
      'Mentoring 3 UI/UX designers, guiding them on UX fundamentals, visual hierarchy, and design system best practices.',
      'Conducting design reviews and maintaining UX consistency across products.',
      'Collaborating with product managers, developers, and stakeholders to align UX with business objectives.',
      'Driving AI-assisted workflows to improve delivery speed and reduce rework.'
    ],
  },
  {
    id: '2',
    company: 'TekRevol',
    role: 'Senior UX/UI Designer',
    location: 'Karachi, Pakistan',
    startDate: 'Jan 2024',
    endDate: 'Jul 2025',
    description: 'Built and scaled a super-app design system, improving development efficiency by 25%.',
    highlights: [
      'Built and scaled a super-app design system, improving development efficiency by 25%.',
      'Delivered high-fidelity interactive prototypes for stakeholder and client alignment.',
      'Designed and shipped applications for US-based startups and UAE government entities.',
      'Successfully managed multiple projects in parallel while maintaining quality and timelines.'
    ],
  },
  {
    id: '3',
    company: 'InterNative Labs',
    role: 'Manager UI/UX Designer',
    location: 'Sindh, Pakistan',
    startDate: 'Nov 2023',
    endDate: 'Dec 2023',
    description: 'Owned and managed all UI/UX initiatives under the creative department.',
    highlights: [
      'Owned and managed all UI/UX initiatives under the creative department.',
      'Designed and delivered Infinibay, a virtual server management platform.',
      'Established component-based design systems and interaction standards.'
    ],
  },
  {
    id: '4',
    company: 'Digitechtic',
    role: 'Manager UI/UX Designer',
    location: 'Sindh, Pakistan',
    startDate: 'Aug 2023',
    endDate: 'Nov 2023',
    description: 'Led full-stack design across branding, web platforms, and social media.',
    highlights: [
      'Led full-stack design across branding, web platforms, and social media.',
      'Designed internal brand websites and created 100+ social media assets.',
      'Collaborated closely with development and marketing teams on campaign execution.'
    ],
  },
  {
    id: '5',
    company: 'Apex Tech World',
    role: 'Creative Team Lead',
    location: 'Sindh, Pakistan',
    startDate: 'May 2023',
    endDate: 'Jul 2023',
    description: 'Managed the creative department delivering websites, mobile apps, branding, and social media content.',
    highlights: [
      'Managed the creative department delivering websites, mobile apps, branding, and social media content.',
      'Supervised designers and coordinated with development teams to ensure smooth project delivery.',
      'Managed business social media accounts and Meta Business Suite.'
    ],
  },
  {
    id: '6',
    company: 'Innovative Network Pvt Ltd',
    role: 'Lead UI/UX Designer',
    location: 'Sindh, Pakistan',
    startDate: 'Apr 2021',
    endDate: 'May 2023',
    description: 'Designed 20+ mobile applications and 100+ web dashboards across a 2-year tenure.',
    highlights: [
      'Progressed from Website Designer to Lead UI/UX with three promotions in two years.',
      'Designed 20+ mobile applications and 100+ web dashboards.',
      'Worked directly with Saudi-based enterprise clients, handling design discussions and feedback cycles.',
      'Designed CRM and HRM systems and collaborated with developers and business analysts.',
      'Contributed to a local Pakistan government law project website.'
    ],
  },
  {
    id: '7',
    company: 'Quad Tech Pvt Ltd',
    role: 'Junior UI/UX Designer',
    location: 'Pakistan',
    startDate: 'Feb 2021',
    endDate: 'Apr 2021',
    description: 'Designed website mockups and graphic assets for the sales department.',
    highlights: [
      'Designed website mockups and graphic assets for the sales department.',
      'Supported rapid design needs for client proposals.'
    ],
  },
  {
    id: '8',
    company: 'Discover I Tech',
    role: 'Intern Graphic Designer',
    location: 'Pakistan',
    startDate: 'Jan 2021',
    endDate: 'Jan 2021',
    description: 'Designed website banners, inner pages, and form layouts.',
    highlights: [
      'Designed website banners, inner pages, and form layouts.'
    ],
  }
];

export const softwareProjects = [
  {
    name: 'AI Client Briefer',
    description: 'An intelligent client intake and brief generation platform that streamlines the initial phase of agency-client collaboration.',
    link: 'https://ai-client-briefer.vercel.app',
    credentials: {
      email: 'demo@test.com',
      password: 'password123',
    },
  },
];
