export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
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
    image: '/src/assets/project-images/medivio/med3.jpeg',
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
    image: '/src/assets/project-images/meth/meth1.jpeg',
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
  }
];

export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getProjectsByCategory = (category: Project['category']) => 
  projects.filter(p => p.category === category);
export const getProjectById = (id: string) => projects.find(p => p.id === id);