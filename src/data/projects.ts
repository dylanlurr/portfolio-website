export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  textColor?: 'text-white' | 'text-black';
  titleColor?: 'text-white' | 'text-black';
  dateColor?: 'text-white' | 'text-black';
  role?: string;
  industry?: string[];
  tags: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  links: {
    live?: string;
    repo?: string;
    case_study?: string;
    pitch_deck?: string;
    demo_video?: string;
    prototype?: string;
    buidl?: string;
  };
  featured?: boolean;
  category: 'frontend' | 'ai' | 'quant' | 'fullstack';
  date: string;
}

export const projects: Project[] = [
  {
    id: 'medivio',
    title: 'MediVio',
    description: 'A comprehensive digital health platform developed by Team ReViLan that addresses fragmented healthcare services through AI camera diagnostics, online consultations, digital medical records, and vaccination management. Features hospital reservations and emergency services, creating a holistic health ecosystem with a SUS score of 78 (Good to Excellent) while supporting Indonesia\'s digital healthcare adoption and UN SDGs.',
    image: '/project-images/medivio/figma-product-mockup.jpeg',
    textColor: 'text-white',
    role: 'UI/UX Designer',
    industry: ['Healthcare'],
    tags: ['Figma', 'UI/UX Design', 'Prototyping', 'Canva', 'Video Editing', 'Healthcare'],
    metrics: [
      { label: 'SUS Score', value: '78/100' },
      { label: 'Rating', value: 'Good to Excellent' },
      { label: 'Year', value: '2024' }
    ],
    links: {
      case_study: '/work/medivio',
      pitch_deck: 'https://www.canva.com/design/DAGOpzeSjnw/R51MuV78NtoaZccAXcC0Kg/view?utm_content=DAGOpzeSjnw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he7e1455bd9',
      demo_video: 'https://www.youtube.com/watch?v=bMaId0j2i7M',
      prototype: 'https://www.figma.com/proto/5jOL4j4Oo8NLLhnxa9MKGk/HighFidelity_Medivio_TeamReViLan?node-id=0-1&t=BWVBZQQYtvX45soo-1'
    },
    featured: true,
    category: 'frontend',
    date: '2024'
  },
  {
    id: 'meth-math-solver',
    title: 'Meth',
    description: 'A machine learning project that assists students in solving handwritten mathematical problems through intelligent, step-by-step solutions. Combines computer vision and symbolic computation using CNN for symbol recognition, OCR for text conversion, and SymPy for computation. Addresses learning challenges in Indonesian mathematics education by providing interactive problem-solving support for arithmetic, algebra, and geometry.',
    image: '/project-images/meth/meth-product-mockup.jpeg',
    role: 'Machine Learning Engineer',
    industry: ['Education'],
    tags: ['Python', 'CNN', 'OCR', 'SymPy', 'Machine Learning', 'Computer Vision', 'Education'],
    metrics: [
      { label: 'Topics', value: 'Arithmetic, Algebra, Geometry' },
      { label: 'Technology', value: 'CNN + OCR + SymPy' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/ve11yn/Meth',
      pitch_deck: 'https://www.canva.com/design/DAGpxxWvnYw/rHnpesbghYCBDjO8KVP1Pg/view?utm_content=DAGpxxWvnYw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h8c5ec079e5',
      demo_video: 'https://drive.google.com/file/d/1R9pDKK5SaYBscGYFUVyHz0iMV-KAwC8a/view'
    },
    featured: true,
    category: 'ai',
    date: '2025'
  },
  {
    id: 'iris-recognition-app',
    title: 'IRIS',
    description: 'An AI-powered mobile application designed to enhance independence and quality of life for elderly individuals and people with visual impairments. Integrates computer vision, OCR, and text-to-speech to enable users to recognize objects, read text, and receive real-time voice feedback. Built with Flutter, YOLOv11, Google Cloud Vision, and Firebase, optimized for mid-to-low-end Android devices with offline support to ensure broader accessibility in Indonesia.',
image: '/project-images/iris/iris-product-mockup.svg',
    titleColor: 'text-white',
    dateColor: 'text-black',
    role: 'Computer Vision Developer',
    industry: ['Accessibility'],
    tags: ['Flutter', 'YOLOv11', 'Google Cloud Vision', 'Firebase', 'OCR', 'Text-to-Speech', 'Accessibility'],
    metrics: [
      { label: 'Target Users', value: 'Elderly & Visually Impaired' },
      { label: 'Device Support', value: 'Low-to-Mid Range Android' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/valentypo/iris_application',
      pitch_deck: 'https://pitch.com/v/iris-pitchdeck-6bpi4u',
      demo_video: 'https://drive.google.com/file/d/1wqCd9k1_z7zeduwQUfpjJzqOxzsBXKPb/view',
      prototype: 'https://www.figma.com/proto/AdBe2I15p1w9XObygvsebZ/I.R.I.S?node-id=0-1&t=mo4E3GJak2VP6FP0-1'
    },
    featured: true,
    category: 'ai',
    date: '2025'
  },
  {
    id: 'cura-web3-health',
    title: 'Cura',
    description: 'An AI-powered, Web3-enabled health companion designed to make healthcare accessible, secure, and personalized. Built on Fetch.ai and the Internet Computer (ICP), Cura integrates intelligent symptom analysis, safe pharmaceutical management, doctor scheduling, and wellness tracking into a single platform. Leverages multi-agent technology with specialized agents for doctors, pharmacies, and wellness, supported by ICP canisters and Fetch.ai\'s uAgents framework for secure decentralized data storage and AI-driven insights.',
    image: '/project-images/cura/cura-product-mockup.jpeg',
    textColor: 'text-white',
    role: 'Full Stack Developer',
    industry: ['Web3', 'Healthcare'],
    tags: ['Python', 'React', 'Motoko', 'Fetch.ai', 'ICP Canisters', 'Web3', 'AI', 'Healthcare'],
    metrics: [
      { label: 'Architecture', value: 'Multi-Agent Web3' },
      { label: 'Focus', value: 'Healthcare Accessibility' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/Jaliem/monkeysicp',
      pitch_deck: 'https://www.canva.com/design/DAGw0ZQLx2M/AYmBFyvqojyDZB991JCx1Q/view?utm_content=DAGw0ZQLx2M&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h882408de20',
      demo_video: 'https://youtu.be/vHCXjr8FobY',
      buidl: 'https://dorahacks.io/buidl/31744'
    },
    featured: true,
    category: 'fullstack',
    date: '2025'
  },
  {
    id: 'terra-climate-ai',
    title: 'Terra',
    description: 'A platform for climate intelligence and urban planning.',
    image: '/project-images/terra/terra-product-mockup.jpeg',
    textColor: 'text-white',
    role: 'Frontend Developer',
    industry: ['Urban Planning', 'Climate Tech'],
    tags: ['React', 'Node.js', 'AI', 'Climate Tech'],
    metrics: [
      { label: 'Focus', value: 'Climate Intelligence' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      live: 'https://terra.vercel.app/',
      repo: 'https://github.com/dylanlorrenzo/terra'
    },
    featured: true,
    category: 'fullstack',
    date: '2025'
  }
];

export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getProjectsByCategory = (category: Project['category']) => 
  projects.filter(p => p.category === category);
export const getProjectById = (id: string) => projects.find(p => p.id === id);