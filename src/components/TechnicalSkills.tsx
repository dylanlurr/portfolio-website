import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Database, Palette, Wrench, Cloud, Brain, Terminal, Globe, 
  GitBranch, Layers, FileCode, Zap, Figma, Box, Server, MonitorSpeaker 
} from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  category: string;
  glowColor: string;
}

// Custom icon components for better representation
const PythonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10" fill="currentColor">
    <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
  </svg>
);

const JavaScriptIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10" fill="currentColor">
    <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
  </svg>
);

const TypeScriptIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10" fill="currentColor">
    <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
  </svg>
);

const ReactIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10" fill="currentColor">
    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.13 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.543-.132zm4.896 6.403a18.64 18.64 0 0 1 2.993.277 15.835 15.835 0 0 1-1.48 2.654 15.78 15.78 0 0 1-1.513-2.931zm-3.153.048a15.406 15.406 0 0 1-1.48 2.77 15.82 15.82 0 0 1-1.498-2.76c.87-.137 1.761-.235 2.978-.01zm-.536 4.5c-.32.19-.698.27-1.085.27-1.012 0-2.514-.807-4.13-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54.112.49.195.964.254 1.42.23 1.867-.054 3.318-.714 3.706z"/>
  </svg>
);

const skillsData: Skill[] = [
  { name: 'Python', icon: PythonIcon, color: 'bg-slate-600', category: 'Programming', glowColor: 'rgba(100, 116, 139, 0.4)' },
  { name: 'JavaScript', icon: JavaScriptIcon, color: 'bg-amber-700', category: 'Programming', glowColor: 'rgba(245, 158, 11, 0.4)' },
  { name: 'TypeScript', icon: TypeScriptIcon, color: 'bg-blue-700', category: 'Programming', glowColor: 'rgba(29, 78, 216, 0.4)' },
  { name: 'C++', icon: FileCode, color: 'bg-gray-700', category: 'Programming', glowColor: 'rgba(107, 114, 128, 0.4)' },
  { name: 'React', icon: ReactIcon, color: 'bg-teal-700', category: 'Frontend', glowColor: 'rgba(15, 118, 110, 0.4)' },
  { name: 'Next.js', icon: Layers, color: 'bg-slate-800', category: 'Frontend', glowColor: 'rgba(71, 85, 105, 0.4)' },
  { name: 'Flask', icon: Server, color: 'bg-green-700', category: 'Backend', glowColor: 'rgba(21, 128, 61, 0.4)' },
  { name: 'FastAPI', icon: Zap, color: 'bg-emerald-700', category: 'Backend', glowColor: 'rgba(4, 120, 87, 0.4)' },
  { name: 'AI & ML', icon: Brain, color: 'bg-purple-700', category: 'AI/ML', glowColor: 'rgba(126, 34, 206, 0.4)' },
  { name: 'Tailwind', icon: Palette, color: 'bg-sky-700', category: 'Design', glowColor: 'rgba(3, 105, 161, 0.4)' },
  { name: 'Figma', icon: Figma, color: 'bg-rose-700', category: 'Design', glowColor: 'rgba(190, 18, 60, 0.4)' },
  { name: 'SQL', icon: Database, color: 'bg-orange-700', category: 'Database', glowColor: 'rgba(194, 65, 12, 0.4)' },
  { name: 'REST API', icon: Globe, color: 'bg-indigo-700', category: 'Database', glowColor: 'rgba(67, 56, 202, 0.4)' },
  { name: 'Vercel', icon: Box, color: 'bg-zinc-800', category: 'DevOps', glowColor: 'rgba(63, 63, 70, 0.4)' },
  { name: 'GitHub', icon: GitBranch, color: 'bg-gray-800', category: 'Tools', glowColor: 'rgba(107, 114, 128, 0.4)' },
  { name: 'VS Code', icon: MonitorSpeaker, color: 'bg-blue-800', category: 'Tools', glowColor: 'rgba(30, 64, 175, 0.4)' },
];

export const TechnicalSkills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 tracking-tight">
          Technical Skills
        </h2>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto">
          A showcase of my technical expertise across various domains of software development.
        </p>
      </div>

      {/* Skills Grid */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px", amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.04,
              delayChildren: 0.2
            }
          }
        }}
      >
        {skillsData.map((skill, index) => {
          const IconComponent = skill.icon;
          // Calculate reverse index for exit animation (last item exits first)
          const reverseIndex = skillsData.length - 1 - index;
          
          return (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { 
                  opacity: 0, 
                  x: -15,
                  scale: 0.98 
                },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  scale: 1,
                  transition: {
                    duration: 0.5,
                    ease: "easeOut"
                  }
                }
              }}
              whileHover={{ 
                scale: 1.05,
                y: -8,
                transition: { 
                  duration: 0.3,
                  ease: "easeOut"
                }
              }}
              onHoverStart={() => setHoveredSkill(skill.name)}
              onHoverEnd={() => setHoveredSkill(null)}
              className={`
                relative aspect-square p-6 cursor-pointer
                flex flex-col items-center justify-center gap-3
                transition-all duration-300 ease-out
                ${skill.color}
              `}
              style={{
                boxShadow: hoveredSkill === skill.name 
                  ? `0 0 30px ${skill.glowColor}, 0 0 60px ${skill.glowColor}, 0 0 100px ${skill.glowColor}, 0 15px 35px rgba(0,0,0,0.3)` 
                  : '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              {/* Icon */}
              <div className="relative">
                <IconComponent className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-lg" />
              </div>

              {/* Skill Name */}
              <div className="text-center">
                <h3 className="text-sm md:text-base font-bold text-white drop-shadow-lg">
                  {skill.name}
                </h3>
                <p className="text-xs text-white/70 font-medium uppercase tracking-wide">
                  {skill.category}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};