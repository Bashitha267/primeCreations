import React from 'react';
import { motion } from 'framer-motion';
import { Palette, BookOpen, MessageSquare, Zap } from 'lucide-react';

const GraphicSection = () => {
  const projects = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: 'Book Covers',
      image: 'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Captivating designs that tell your story'
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: 'Social Media Posts',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Eye-catching content for digital engagement'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Brand Logos',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Memorable identities that make an impact'
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: 'Marketing Materials',
      image: 'https://images.pexels.com/photos/3683056/pexels-photo-3683056.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Professional designs that drive results'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-pink-900/20 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Graphic <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Design</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform your ideas into stunning visual communications that resonate with your audience 
            and elevate your brand presence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4 p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white">
                    {project.icon}
                  </div>
                  <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/10 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default GraphicSection;