import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import img11 from '../assets/images/11.png.jpeg';

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleStartProject = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewPortfolio = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const headingWords = ['Transforming', 'Spaces', 'Into', 'Modern', 'Luxury'];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background - Light Elegant Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-bg via-brand-secondary to-brand-bg -z-10" />
      
      {/* Subtle Glow Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-20 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-center min-h-[calc(100vh-180px)] pt-12 sm:pt-16 md:pt-20">
          
          {/* LEFT SIDE - TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isLoaded ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col justify-center"
          >

            {/* Huge Luxury Heading */}
            <motion.div
              className="mb-4 sm:mb-6"
              variants={containerVariants}
              initial="hidden"
              animate={isLoaded ? "visible" : "hidden"}
            >
              <h1 className="flex flex-wrap gap-2 sm:gap-2 md:gap-3 lg:gap-3">
                {headingWords.map((word, index) => (
                  <motion.span
                    key={index}
                    variants={wordVariants}
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold leading-tight ${
                      index === headingWords.length - 1
                        ? 'bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent'
                        : 'text-brand-text'
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
            </motion.div>

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-sm sm:text-base md:text-lg text-brand-paragraph max-w-lg mb-6 sm:mb-8 leading-relaxed"
            >
              Dubai's premier interior design and renovation experts. We transform ordinary spaces into extraordinary luxury living environments that inspire and elevate your lifestyle.
            </motion.p>

            {/* Two Modern Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto mb-6 sm:mb-8"
            >
              {/* Primary Filled Button */}
              <motion.button
                onClick={handleStartProject}
                aria-label="Start Your Project - Contact our interior design team"
                className="px-6 py-3 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold rounded-lg text-sm transition-all duration-300 flex items-center justify-center gap-2 group hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Start Your Project</span>
                <motion.span
                  className="group-hover:translate-x-1 transition-transform"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  aria-hidden="true"
                >
                  →
                </motion.span>
              </motion.button>

              {/* Secondary Outline Button */}
              <motion.button
                onClick={handleViewPortfolio}
                aria-label="View Portfolio - See our interior design projects"
                className="px-6 py-3 border-2 border-brand-accent text-brand-accent font-semibold rounded-lg text-sm transition-all duration-300 hover:bg-brand-accent/10 flex items-center justify-center gap-2 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>View Portfolio</span>
                <span aria-hidden="true">↗</span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex gap-4 sm:gap-6 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-brand-accent/20"
            >
              {[
                { number: '500+', label: 'Projects' },
                { number: '200+', label: 'Clients' },
                { number: '15+', label: 'Years' }
              ].map((stat, index) => (
                <div key={index} className="flex-1">
                  <div className="text-xl sm:text-2xl font-montserrat font-bold bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-xs text-brand-paragraph mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isLoaded ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96 hidden md:block"
          >
            {/* Floating Glass Card - Background */}
            <motion.div
              className="absolute inset-0 rounded-3xl overflow-hidden shadow-lg"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 via-transparent to-amber-600/5 z-10" />
              
              {/* Main Image */}
              <img
                src={img11}
                alt="Luxury interior design showcase - Modern living room with elegant furnishings"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />

              {/* Soft Shadow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/20 via-transparent to-transparent z-5" />
            </motion.div>

            {/* Floating Glass Card - Top Left */}
            <motion.div
              className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 md:-top-4 md:-left-4 bg-brand-white/90 backdrop-blur-md border border-brand-accent/20 rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 z-20 shadow-lg"
              animate={{ y: [0, -12, 0], x: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            >
              <div className="text-xs font-semibold text-brand-accent mb-1">Award Winning</div>
              <div className="text-sm sm:text-base md:text-lg font-montserrat font-bold text-brand-text">Design Excellence</div>
            </motion.div>

            {/* Floating Glass Card - Bottom Right */}
            <motion.div
              className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 md:-bottom-4 md:-right-4 bg-brand-white/90 backdrop-blur-md border border-brand-accent/20 rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 z-20 shadow-lg"
              animate={{ y: [0, 12, 0], x: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <div className="text-xs font-semibold text-brand-accent mb-1">Trusted By</div>
              <div className="text-sm sm:text-base md:text-lg font-montserrat font-bold text-brand-text">200+ Clients</div>
            </motion.div>

            {/* Border Glow */}
            <div className="absolute inset-0 rounded-3xl border-2 border-brand-accent/20 pointer-events-none" />
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
