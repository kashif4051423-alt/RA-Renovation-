import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import img45 from '../assets/images/45.png.jpeg';
import img46 from '../assets/images/46.png.jpeg';
import img47 from '../assets/images/47.png.jpeg';
import img48 from '../assets/images/48.png.jpeg';
import img49 from '../assets/images/49.png.jpeg';
import img11 from '../assets/images/11.png.jpeg';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const testimonials = [
    {
      name: 'Ahmed Al Maktoum',
      role: 'Villa Owner',
      location: 'Dubai Hills Estate',
      text: 'R A Interior transformed our villa beyond expectations. Their attention to detail and professionalism is unmatched. The team understood our vision perfectly and delivered a space that truly feels like home.',
      rating: 5,
      project: 'Villa Renovation',
      image: img45
    },
    {
      name: 'Sarah Johnson',
      role: 'Business Owner',
      location: 'Business Bay',
      text: 'Outstanding service from start to finish. They delivered our office renovation on time and within budget. The modern design has significantly improved our workplace environment and employee satisfaction.',
      rating: 5,
      project: 'Office Interior',
      image: img46
    },
    {
      name: 'Mohammed Hassan',
      role: 'Apartment Owner',
      location: 'Dubai Marina',
      text: 'The team brought our vision to life with exceptional craftsmanship. Highly recommend their services. Every detail was carefully considered, and the result exceeded our expectations.',
      rating: 5,
      project: 'Penthouse Design',
      image: img47
    },
    {
      name: 'Emily Rodriguez',
      role: 'Hotel Manager',
      location: 'Downtown Dubai',
      text: 'Professional, creative, and reliable. R A Interior renovated our boutique hotel with stunning results. Our guests consistently compliment the elegant interiors and attention to detail.',
      rating: 5,
      project: 'Hotel Renovation',
      image: img48
    },
    {
      name: 'Khalid Abdullah',
      role: 'Restaurant Owner',
      location: 'JBR Walk',
      text: 'They created an amazing dining atmosphere that our customers love. The design perfectly captures our brand identity while maintaining functionality. Highly professional team!',
      rating: 5,
      project: 'Restaurant Design',
      image: img49
    },
    {
      name: 'Lisa Chen',
      role: 'Homeowner',
      location: 'Palm Jumeirah',
      text: 'From consultation to completion, the experience was seamless. The smart home integration and minimalist design transformed our apartment into a modern sanctuary. Absolutely worth it!',
      rating: 5,
      project: 'Smart Home Design',
      image: img11
    }
  ];

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay, testimonials.length]);

  const handlePrev = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-secondary">
      {/* Subtle Glow Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-accent/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/2 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block text-brand-accent text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3 sm:mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Client Stories
          </motion.span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6">
            What Our Clients <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-brand-paragraph max-w-2xl mx-auto px-2">
            Real testimonials from satisfied clients across Dubai
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-brand-white to-brand-secondary border border-brand-accent/20 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-center">
                {/* Client Image */}
                <motion.div
                  className="md:col-span-1 flex justify-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden border-2 border-brand-accent/30 shadow-lg">
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/40 to-transparent" />
                  </div>
                </motion.div>

                {/* Quote & Details */}
                <motion.div
                  className="md:col-span-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-3 sm:mb-4">
                    {[...Array(current.rating)].map((_, i) => (
                      <motion.svg
                        key={i}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-brand-accent sm:w-5 sm:h-5"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                      >
                        <polygon points="12 2 15.09 10.26 24 10.26 17.55 16.74 20.64 25 12 19.52 3.36 25 6.45 16.74 0 10.26 8.91 10.26"></polygon>
                      </motion.svg>
                    ))}
                  </div>

                  {/* Large Quote Text */}
                  <motion.p
                    className="text-sm sm:text-base md:text-lg font-poppins font-bold text-brand-text mb-3 sm:mb-4 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    "{current.text}"
                  </motion.p>

                  {/* Client Info */}
                  <motion.div
                    className="space-y-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    <h4 className="text-base sm:text-lg font-poppins font-bold text-brand-accent">
                      {current.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-brand-gray">
                      {current.role} • {current.location}
                    </p>
                    <div className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-brand-accent/20 rounded-full text-xs text-brand-accent font-semibold mt-2">
                      {current.project}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <motion.div
            className="flex items-center justify-between mt-8 sm:mt-10 md:mt-12 gap-2 sm:gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {/* Previous Button */}
            <motion.button
              onClick={handlePrev}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-brand-accent/20 transition-all duration-300 flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </motion.button>

            {/* Indicators */}
            <div className="flex gap-1 sm:gap-2 flex-wrap justify-center">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setAutoplay(false);
                    setCurrentIndex(index);
                  }}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-6 sm:w-8 bg-brand-accent'
                      : 'w-1.5 sm:w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={handleNext}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-brand-accent/20 transition-all duration-300 flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
