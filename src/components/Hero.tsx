import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section 
      id="home"
      className="h-screen w-full relative bg-white"
    >
      <div className="absolute bottom-16 right-24">
        <motion.h1
          className="text-8xl font-normal text-black"
          style={{ fontFamily: "'Raleway', sans-serif", willChange: 'opacity, transform' }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          DYLAN LORRENZO
        </motion.h1>
        <motion.p
          className="text-lg font-light text-black/70 mt-3 text-left"
          style={{ fontFamily: "'Raleway', sans-serif", willChange: 'opacity, transform' }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          I focus on web design, artificial intelligence, and Web3 technologies like cryptocurrency.
        </motion.p>
      </div>
    </section>
  );
};