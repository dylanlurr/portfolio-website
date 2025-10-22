const skills = [
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: 'bg-[#306998]', textColor: 'text-white' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: 'bg-[#20232A]', textColor: 'text-white' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', color: 'bg-[#007ACC]', textColor: 'text-white' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: 'bg-[#f0db4f]', textColor: 'text-[#323330]' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', color: 'bg-[#0A0A0A]', textColor: 'text-white' },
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
                <div className="grid grid-cols-12 gap-4 items-start pt-20 -mb-14">
          <div 
            className="col-span-12 lg:col-span-2 lg:pl-6 opacity-0 animate-fade-in"
            style={{ animationDelay: '0ms' }}
          >
            <h2 
              className="text-xl font-light text-black/70"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              About
            </h2>
          </div>

          <div 
            className="col-span-12 lg:col-span-9 lg:pl-80 opacity-0 animate-fade-in"
            style={{ animationDelay: '200ms' }}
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
              I'm a developer who loves exploring how the web and AI can work together to create better experiences. I focus on full-stack development and artificial intelligence, and I enjoy turning complex ideas into simple, thoughtful products.
            </p>
          </div>
        </div>

        <div className="flex-1 flex items-end justify-start pb-12">
          <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 max-w-6xl w-full lg:pl-5">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`${skill.color} aspect-square flex items-center justify-center p-4 ${skillDisplayConfig[index]} cursor-pointer relative group opacity-0 animate-fade-in`}
                style={{
                  transformOrigin: 'center center',
                  willChange: 'transform',
                  animationDelay: `${200 + index * 80}ms`
                }}
              >
                <div className="text-center transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-2">
                  <img src={skill.logo} alt={skill.name} className="w-8 h-8 mx-auto mb-1" loading="lazy" />
                  <p className={`${skill.textColor} text-[9px] md:text-[10px] font-medium`} style={{ fontFamily: "'Raleway', sans-serif" }}>
                    {skill.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};