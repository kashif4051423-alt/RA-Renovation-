import { useState } from 'react';
import { motion } from 'framer-motion';
import ServiceModal from './ServiceModal';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const services = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
      title: 'Interior Design',
      description: 'Bespoke interior design solutions that reflect your style and enhance functionality with premium materials and expert craftsmanship.',
      color: 'from-brand-accent/10 to-amber-100'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9h12M6 9l1.5-4.5h9l1.5 4.5M6 9v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"></path>
          <line x1="10" y1="14" x2="14" y2="14"></line>
        </svg>
      ),
      title: 'Complete Renovation',
      description: 'Full-scale renovation services transforming your space into a modern masterpiece with attention to every detail.',
      color: 'from-blue-100 to-cyan-100'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 4h12v10H6z"></path>
          <rect x="4" y="14" width="16" height="6" rx="1"></rect>
          <line x1="6" y1="4" x2="6" y2="2"></line>
          <line x1="18" y1="4" x2="18" y2="2"></line>
        </svg>
      ),
      title: 'Custom Furniture',
      description: 'Handcrafted furniture pieces designed to perfectly complement your interior with premium materials and finishes.',
      color: 'from-purple-100 to-pink-100'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      ),
      title: 'Project Management',
      description: 'End-to-end project management ensuring timely delivery and quality execution with dedicated project coordinators.',
      color: 'from-green-100 to-emerald-100'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <circle cx="9" cy="10" r="1"></circle>
          <circle cx="12" cy="10" r="1"></circle>
          <circle cx="15" cy="10" r="1"></circle>
        </svg>
      ),
      title: 'Consultation Services',
      description: 'Expert consultation to help you make informed decisions about your interior design and renovation projects.',
      color: 'from-orange-100 to-yellow-100'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="1"></circle>
          <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"></path>
        </svg>
      ),
      title: 'Maintenance & Support',
      description: 'Comprehensive maintenance and support services to keep your space looking pristine for years to come.',
      color: 'from-red-100 to-rose-100'
    }
  ];

  const handleLearnMore = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <>
      <section id="services" className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-secondary">
        {/* Subtle Glow Effects */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-accent/3 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-accent/2 rounded-full blur-3xl" />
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
              What We Offer
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6">
              Our Renovation <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-brand-paragraph max-w-2xl mx-auto px-2">
              Comprehensive solutions tailored to transform your space into a luxury sanctuary
            </p>
          </motion.div>

          {/* Services Grid - Modern Responsive */}
          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {/* Premium Card */}
                <div className={`relative h-full bg-gradient-to-br ${service.color} border border-brand-accent/20 rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:border-brand-accent/40 hover:shadow-lg`}>
                  
                  {/* Glow on Hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, rgba(200, 155, 109, 0.08), transparent)`,
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <motion.div
                      className="text-4xl mb-4 inline-block text-brand-accent"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.icon}
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-montserrat font-bold text-brand-text mb-3 group-hover:text-brand-accent transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-brand-paragraph text-sm leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>

                    {/* Learn More Button */}
                    <motion.button
                      onClick={() => handleLearnMore(service.title)}
                      className="flex items-center gap-2 text-brand-accent font-semibold text-sm hover:text-brand-text transition-colors duration-300"
                      whileHover={{ x: 8 }}
                      transition={{ duration: 0.3 }}
                    >
                      Learn More
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service Modal */}
      <ServiceModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        service={selectedService}
      />
    </>
  );
};

export default Services;
