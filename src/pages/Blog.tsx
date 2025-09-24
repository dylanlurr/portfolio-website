import { motion } from 'framer-motion';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'ml-in-finance',
    title: 'Machine Learning Applications in Quantitative Finance',
    excerpt: 'Exploring how modern ML techniques are revolutionizing portfolio optimization and risk management in financial markets.',
    date: '2024-03-15',
    readTime: '8 min read',
    category: 'AI & Finance',
    image: '/api/placeholder/600/300'
  },
  {
    id: 'react-performance',
    title: 'Advanced React Performance Optimization Techniques',
    excerpt: 'Deep dive into React performance patterns, from code splitting to concurrent features that actually matter.',
    date: '2024-03-01',
    readTime: '12 min read',
    category: 'Frontend',
    image: '/api/placeholder/600/300'
  },
  {
    id: 'neural-networks-intuition',
    title: 'Building Intuition for Neural Networks',
    excerpt: 'A visual and mathematical approach to understanding how neural networks learn and make predictions.',
    date: '2024-02-20',
    readTime: '15 min read',
    category: 'AI & ML',
    image: '/api/placeholder/600/300'
  }
];

const Blog = () => {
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
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              My <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Thoughts on technology, machine learning, quantitative finance, and frontend development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group hover:shadow-glow-lg transition-all duration-300"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Badge variant="secondary">{post.category}</Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={14} />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-display font-semibold mb-3 group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <Button variant="ghost" size="sm" asChild>
                      <a href={`/blog/${post.id}`} className="flex items-center gap-2">
                        Read More
                        <ArrowRight size={14} />
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Coming Soon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-16"
          >
            <div className="glass-card p-12 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-xl font-display font-semibold mb-4">More Posts Coming Soon</h3>
              <p className="text-muted-foreground mb-6">
                I'm currently working on more in-depth articles about AI research, 
                quantitative analysis, and modern web development.
              </p>
              <Button variant="outline" asChild>
                <a href="/contact">Subscribe for Updates</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;