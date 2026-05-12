import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import img41 from '../assets/images/41.png.jpeg';
import img42 from '../assets/images/42.png.jpeg';
import img44 from '../assets/images/44.png.jpeg';
import img45 from '../assets/images/45.png.jpeg';
import img46 from '../assets/images/46.png.jpeg';
import img47 from '../assets/images/47.png.jpeg';
import img48 from '../assets/images/48.png.jpeg';
import ImageSlider from './ImageSlider';

const AboutUs = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    years: 0,
    clients: 0,
    team: 0
  });

  useEffect(() => {
    const intervals = {
      projects: setInterval(() => {
        setCounters(prev => ({
          ...prev,
          projects: prev.projects < 500 ? prev.projects + 10 : 500
        }));
      }, 20),
      years: setInterval(() => {
        setCounters(prev => ({
          ...prev,
          years: prev.years < 15 ? prev.years + 1 : 15
        }));
      }, 100),
      clients: setInterval(() => {
        setCounters(prev => ({
          ...prev,
          clients: prev.clients < 200 ? prev.clients + 5 : 200
        }));
      }, 30),
      team: setInterval(() => {
        setCounters(prev => ({
          ...prev,
          team: prev.team < 50 ? prev.team + 2 : 50
        }));
      }, 40)
    };

    return () => {
      Object.values(intervals).forEach(interval => clearInterval(interval));
    };
  }, []);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-secondary mt-12 sm:mt-16 md:mt-20">
      {/* Subtle Glow Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-accent/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/2 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Main Split Layout */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center mb-12 sm:mb-16">
          
          {/* LEFT - IMAGE SLIDER */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="hidden md:block"
          >
            <ImageSlider 
              images={[img41, img42, img44, img45, img46, img47, img48]}
              onImageClick={(index) => console.log('Image clicked:', index)}
            />
          </motion.div>

          {/* RIGHT - TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col justify-center"
          >
            {/* Label */}
            <motion.span
              className="inline-block text-brand-accent text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3 sm:mb-4 w-fit"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              About Our Studio
            </motion.span>

            {/* Large Heading */}
            <motion.h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6 md:mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Crafting Luxury <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Spaces</span> Since 2009
            </motion.h2>

            {/* Elegant Paragraph Spacing */}
            <motion.div
              className="space-y-3 sm:space-y-4 mb-6 sm:mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <p className="text-sm sm:text-base md:text-lg text-brand-paragraph leading-relaxed">
                R A Interior & Renovation Experts is Dubai's premier luxury architecture and interior design studio. We specialize in transforming residential, commercial, and hospitality spaces into extraordinary works of art that inspire and elevate.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-brand-paragraph leading-relaxed">
                Our award-winning team of designers, architects, and craftsmen brings over 15 years of expertise to every project. From concept to completion, we manage every detail with precision, ensuring your vision becomes reality.
              </p>
            </motion.div>

            {/* Company Story Section */}
            <motion.div
              className="mb-6 sm:mb-8 p-4 sm:p-5 md:p-6 bg-brand-text/10 border border-brand-accent/20 rounded-lg sm:rounded-xl md:rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h3 className="text-brand-accent font-semibold uppercase tracking-widest text-xs mb-2">Our Story</h3>
              <p className="text-brand-paragraph leading-relaxed text-sm">
                Founded in 2009, we've grown from a small design studio to Dubai's most trusted luxury renovation partner. Our commitment to excellence, innovation, and client satisfaction has earned us recognition across the UAE and beyond.
              </p>
            </motion.div>

            {/* Animated Counters */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { value: counters.projects, label: 'Projects', suffix: '+' },
                { value: counters.years, label: 'Years', suffix: '+' },
                { value: counters.clients, label: 'Clients', suffix: '+' },
                { value: counters.team, label: 'Team', suffix: '+' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-brand-text/10 border border-brand-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 text-center hover:border-brand-accent/40 transition-all duration-300"
                >
                  <motion.div
                    className="text-xl sm:text-2xl md:text-3xl font-montserrat font-bold bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent mb-1"
                    key={stat.value}
                  >
                    {stat.value}{stat.suffix}
                  </motion.div>
                  <div className="text-xs text-brand-paragraph uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Core Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 sm:mt-16 md:mt-20 pt-12 sm:pt-16 md:pt-20 border-t border-brand-accent/20"
        >
          <motion.div
            className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-montserrat font-bold text-brand-text mb-2 sm:mb-3">
              Our Core <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Values</span>
            </h3>
            <p className="text-xs sm:text-sm text-brand-paragraph max-w-2xl mx-auto px-2">The principles that guide every project and decision</p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { 
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 10.26 24 10.26 17.55 16.74 20.64 25 12 19.52 3.36 25 6.45 16.74 0 10.26 8.91 10.26"></polygon>
                  </svg>
                ),
                title: 'Excellence',
                description: 'Exceptional quality in every detail'
              },
              { 
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ),
                title: 'Integrity',
                description: 'Transparent and honest partnerships'
              },
              { 
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                ),
                title: 'Client Focus',
                description: 'Your vision is our priority'
              },
              { 
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1"></circle>
                    <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"></path>
                  </svg>
                ),
                title: 'Innovation',
                description: 'Cutting-edge design solutions'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-brand-secondary border border-brand-accent/20 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 text-center group hover:border-brand-accent/40 hover:bg-brand-bg transition-all duration-300"
                whileHover={{ y: -8 }}
              >
                <motion.div
                  className="text-brand-accent mb-2 sm:mb-3 inline-block"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  {value.icon}
                </motion.div>
                <h4 className="text-base sm:text-lg font-montserrat font-semibold text-brand-accent mb-1 sm:mb-2">{value.title}</h4>
                <p className="text-brand-paragraph text-xs leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
