import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Globe, Check } from 'lucide-react';

const WebDevSection = () => {
  const packages = [
    {
      name: 'Bronze',
      price: '$999',
      color: 'from-yellow-600 to-yellow-700',
      features: [
        'Responsive Website Design',
        'Up to 5 Pages',
        'Basic SEO Optimization',
        'Contact Form Integration',
        '3 Months Support'
      ]
    },
    {
      name: 'Silver',
      price: '$1,999',
      color: 'from-gray-400 to-gray-600',
      popular: true,
      features: [
        'Everything in Bronze',
        'Up to 10 Pages',
        'Advanced SEO',
        'Blog/CMS Integration',
        'Social Media Integration',
        '6 Months Support'
      ]
    },
    {
      name: 'Gold',
      price: '$3,999',
      color: 'from-yellow-400 to-yellow-600',
      features: [
        'Everything in Silver',
        'Unlimited Pages',
        'E-commerce Functionality',
        'Custom Web App Features',
        'Performance Optimization',
        '12 Months Support'
      ]
    }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Modern shopping experience with advanced features',
      image: 'https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Restaurant App',
      description: 'Digital menu and ordering system',
      image: 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tech: ['React Native', 'Firebase', 'Stripe']
    },
    {
      title: 'Portfolio Website',
      description: 'Elegant showcase for creative professionals',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tech: ['Next.js', 'Tailwind', 'Sanity']
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Web & App <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Development</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Creating digital experiences that engage, perform, and drive results for your business.
          </p>
        </motion.div>

        {/* Pricing Packages */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Our Packages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border ${
                  pkg.popular ? 'border-purple-500 scale-105' : 'border-gray-700/50'
                } hover:border-purple-500/50 transition-all duration-300`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className={`text-center mb-6 p-4 rounded-xl bg-gradient-to-r ${pkg.color} text-white`}>
                  <h4 className="text-2xl font-bold">{pkg.name}</h4>
                  <div className="text-3xl font-bold mt-2">{pkg.price}</div>
                </div>
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300">
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Latest Projects */}
        <div>
          <h3 className="text-2xl font-bold text-white text-center mb-8">Latest Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300">
              See More Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevSection;