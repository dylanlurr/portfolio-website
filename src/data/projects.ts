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
  };
  featured?: boolean;
  category: 'frontend' | 'ai' | 'quant' | 'fullstack';
  date: string;
}

export const projects: Project[] = [
  {
    id: 'ai-trading-platform',
    title: 'AI-Powered Trading Dashboard',
    description: 'Real-time cryptocurrency trading platform with ML-driven market analysis, sentiment tracking, and automated trading strategies.',
    image: '/src/assets/ai-trading-platform.jpg',
    tags: ['React', 'TypeScript', 'Python', 'TensorFlow', 'WebSocket', 'D3.js'],
    metrics: [
      { label: 'Accuracy', value: '+92%' },
      { label: 'Latency', value: '<50ms' },
      { label: 'ROI', value: '+34%' }
    ],
    links: {
      live: 'https://demo.trading-ai.com',
      repo: 'https://github.com/dylanlorrenzo/ai-trading',
      case_study: '/work/ai-trading-platform'
    },
    featured: true,
    category: 'ai',
    date: '2024'
  },
  {
    id: 'portfolio-optimizer',
    title: 'Quantitative Portfolio Optimizer',
    description: 'Modern portfolio theory implementation with risk analysis, Monte Carlo simulations, and real-time market data integration.',
    image: '/src/assets/portfolio-optimizer.jpg',
    tags: ['Python', 'NumPy', 'Pandas', 'Next.js', 'D3.js', 'PostgreSQL'],
    metrics: [
      { label: 'Sharpe Ratio', value: '2.4' },
      { label: 'Volatility', value: '-23%' },
      { label: 'Max Drawdown', value: '8.2%' }
    ],
    links: {
      live: 'https://portfolio-optimizer.demo.com',
      repo: 'https://github.com/dylanlorrenzo/portfolio-optimizer',
      case_study: '/work/portfolio-optimizer'
    },
    featured: true,
    category: 'quant',
    date: '2024'
  },
  {
    id: 'neural-style-transfer',
    title: 'Neural Style Transfer App',
    description: 'Web application for artistic style transfer using deep learning, featuring real-time processing and custom model training.',
    image: '/src/assets/neural-style-transfer.jpg',
    tags: ['PyTorch', 'FastAPI', 'React', 'WebGL', 'Docker', 'AWS'],
    metrics: [
      { label: 'Process Time', value: '3.2s' },
      { label: 'Model Size', value: '12MB' },
      { label: 'Accuracy', value: '94%' }
    ],
    links: {
      live: 'https://neural-style.demo.com',
      repo: 'https://github.com/dylanlorrenzo/neural-style-transfer',
      case_study: '/work/neural-style-transfer'
    },
    featured: true,
    category: 'ai',
    date: '2024'
  },
  {
    id: 'realtime-collaboration',
    title: 'Real-time Collaboration Platform',
    description: 'Collaborative workspace with live document editing, video conferencing, and project management features.',
    image: '/src/assets/realtime-collaboration.jpg',
    tags: ['Next.js', 'Socket.io', 'MongoDB', 'WebRTC', 'Redis', 'TypeScript'],
    metrics: [
      { label: 'Users', value: '1000+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Latency', value: '<100ms' }
    ],
    links: {
      live: 'https://collab-platform.demo.com',
      repo: 'https://github.com/dylanlorrenzo/realtime-collab',
      case_study: '/work/realtime-collaboration'
    },
    category: 'fullstack',
    date: '2023'
  },
  {
    id: 'ml-anomaly-detection',
    title: 'ML Anomaly Detection System',
    description: 'Automated anomaly detection system for financial transactions using ensemble methods and real-time monitoring.',
    image: '/src/assets/ml-anomaly-detection.jpg',
    tags: ['Python', 'Scikit-learn', 'Kafka', 'Elasticsearch', 'Grafana', 'Docker'],
    metrics: [
      { label: 'Precision', value: '96.5%' },
      { label: 'Recall', value: '93.2%' },
      { label: 'False Positives', value: '<2%' }
    ],
    links: {
      repo: 'https://github.com/dylanlorrenzo/anomaly-detection',
      case_study: '/work/ml-anomaly-detection'
    },
    category: 'ai',
    date: '2023'
  },
  {
    id: 'interactive-data-viz',
    title: 'Interactive Data Visualization',
    description: 'Dynamic dashboard for exploring complex datasets with custom charts, filters, and real-time updates.',
    image: '/src/assets/interactive-data-viz.jpg',
    tags: ['D3.js', 'React', 'TypeScript', 'WebGL', 'Observable', 'Vite'],
    links: {
      live: 'https://data-viz.demo.com',
      repo: 'https://github.com/dylanlorrenzo/data-visualization',
      case_study: '/work/interactive-data-viz'
    },
    category: 'frontend',
    date: '2023'
  }
];

export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getProjectsByCategory = (category: Project['category']) => 
  projects.filter(p => p.category === category);
export const getProjectById = (id: string) => projects.find(p => p.id === id);