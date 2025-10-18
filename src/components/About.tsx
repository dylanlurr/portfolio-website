import { motion } from 'framer-motion';

const skills = [
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: 'bg-yellow-500' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: 'bg-teal-500' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', color: 'bg-blue-600' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: 'bg-yellow-400' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', color: 'bg-black' },
];

// Compact Plasma-style grid layout that fits in one viewport
const skillDisplayConfig = [
  'col-span-4 row-span-4 row-start-1', // Python (4x4 - large box)
  'col-span-2 row-span-2 row-start-3', // React (2x2 - small box)
  'col-span-2 row-span-2 row-start-3', // TypeScript (2x2 - small box)
  'col-span-2 row-span-2 row-start-3', // JavaScript (2x2 - small box)
  'col-span-2 row-span-2 row-start-3', // Next.js (2x2 - small box)
];

export const About = () => {
  return (
    <section 
      id="about"
      className="h-screen w-full relative bg-white flex items-center justify-center overflow-hidden snap-start pt-20"
    >
      <div className="container mx-auto px-6 py-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-12 gap-4 items-start pt-20 -mb-12">
          <motion.div 
            className="col-span-12 lg:col-span-2 lg:pl-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-xl font-light text-black/70"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              About
            </h2>
          </motion.div>

          <motion.div 
            className="col-span-12 lg:col-span-9 lg:pl-80"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 
              className="text-2xl md:text-3xl lg:text-4xl font-medium text-black"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              A passionate developer building for the future of web and AI.
            </h3>
            <p 
              className="text-xs md:text-sm font-normal text-black/70 mt-4 max-w-3xl"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              I'm a Computer Science student with a strong focus on full-stack development, artificial intelligence, and Web3 technologies. I thrive on solving complex problems and creating beautiful, intuitive, and high-performance digital experiences.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="flex-1 flex items-end justify-start pb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px", amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.2
              }
            }
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 max-w-6xl w-full lg:pl-5">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className={`${skill.color} aspect-square flex items-center justify-center p-4 ${skillDisplayConfig[index]} cursor-pointer relative`}
                variants={{
                  hidden: { 
                    opacity: 0, 
                    scale: 0,
                    y: 20
                  },
                  visible: { 
                    opacity: 1, 
                    scale: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: [0.34, 1.56, 0.64, 1]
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
                style={{
                  transformOrigin: 'center center'
                }}
              >
                <div className="text-center">
                  <img src={skill.logo} alt={skill.name} className="w-8 h-8 mx-auto mb-1 brightness-0 invert" />
                  <p className="text-white text-[9px] md:text-[10px] font-medium" style={{ fontFamily: "'Raleway', sans-serif" }}>
                    {skill.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};