import { motion } from 'framer-motion';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, MapPin, Calendar, GraduationCap } from 'lucide-react';

const skills = {
  'Frontend Development': [
    'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'D3.js'
  ],
  'AI & Machine Learning': [
    'Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas', 'Computer Vision'
  ],
  'Quantitative Analysis': [
    'Portfolio Theory', 'Risk Management', 'Monte Carlo', 'Statistical Modeling', 'Financial Markets'
  ],
  'Backend & Tools': [
    'Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'Linux'
  ]
};

const education = [
  {
    degree: 'Bachelor of Computer Science',
    school: 'BINUS University',
    period: '2022 - 2026',
    status: 'Currently 5th Semester',
    focus: 'Software Engineering, Artificial Intelligence'
  }
];

const About = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I'm an active Computer Science student at BINUS University, currently in my 5th semester, 
              exploring internships where I can apply frontend engineering, AI/ML, and quantitative 
              problem-solving to ship real impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Profile Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="glass-card p-8 rounded-2xl">
                <div className="w-32 h-32 bg-gradient-to-br from-accent-teal to-accent-blue rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-3xl font-bold text-background">DL</span>
                </div>
                
                <h2 className="text-2xl font-display font-bold text-center mb-6">Dylan Lorrenzo</h2>
                
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-accent" />
                    <span>Jakarta, Indonesia</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <GraduationCap size={16} className="text-accent" />
                    <span>BINUS University</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-accent" />
                    <span>5th Semester</span>
                  </div>
                </div>

                <Button variant="default" size="sm" className="w-full mt-6" asChild>
                  <a href="/resume.pdf" download className="flex items-center gap-2">
                    <Download size={16} />
                    Download Resume
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="glass-card p-8 rounded-2xl">
                <h3 className="text-xl font-display font-semibold mb-4">My Journey</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    My passion for technology began with curiosity about how digital experiences come to life. 
                    As a Computer Science student at BINUS University, I've been diving deep into the intersection 
                    of frontend engineering, artificial intelligence, and quantitative analysis.
                  </p>
                  <p>
                    I'm particularly drawn to projects that combine beautiful user interfaces with powerful 
                    backend systems and intelligent algorithms. Whether it's building responsive web applications, 
                    training machine learning models, or analyzing financial data, I love solving complex problems 
                    with elegant solutions.
                  </p>
                  <p>
                    Currently, I'm seeking internship opportunities where I can contribute to meaningful projects 
                    while continuing to grow as a developer and researcher. I'm excited about the possibility of 
                    working with teams that value innovation, quality, and continuous learning.
                  </p>
                </div>
              </div>

              <div className="glass-card p-8 rounded-2xl">
                <h3 className="text-xl font-display font-semibold mb-4">Education</h3>
                {education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-accent pl-6">
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="text-accent font-medium">{edu.school}</p>
                    <p className="text-sm text-muted-foreground">{edu.period} • {edu.status}</p>
                    <p className="text-sm text-muted-foreground mt-1">{edu.focus}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-display font-bold mb-12 text-center">
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, skillList], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <h3 className="text-lg font-display font-semibold mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;