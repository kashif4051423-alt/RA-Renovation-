import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {
  const [activeLink, setActiveLink] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact Us', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => ({
        id: link.id,
        element: document.getElementById(link.id)
      }));

      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element) {
          const sectionTop = section.element.offsetTop;
          const sectionHeight = section.element.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveLink(section.id);
            break;
          }
        }
      }

      if (window.scrollY < 100) {
        setActiveLink('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setActiveLink(id);
    onClose();
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+971559236455';
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/971559236455?text=Hello%2C%20I%20am%20interested%20in%20renovation%20services%20in%20Dubai.', '_blank');
  };

  const handleGetConsultationClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setActiveLink('contact');
      onClose();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Fullscreen Mobile Menu */}
          <motion.div
            className="fixed inset-0 z-50 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="min-h-screen bg-gradient-to-b from-brand-bg via-brand-secondary to-brand-bg flex flex-col"
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                className="absolute top-6 right-6 p-3 hover:bg-white/10 rounded-full transition-colors duration-300 z-10"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Close menu"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-accent">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>

              {/* Content Container */}
              <div className="flex-1 flex flex-col justify-between px-6 py-12">
                {/* Header & Navigation */}
                <div>
                  {/* Header */}
                  <motion.div
                    className="mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    <h2 className="text-4xl font-montserrat font-bold bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent mb-2">
                      R A Interior
                    </h2>
                    <p className="text-brand-paragraph text-sm">Transforming Spaces, Elevating Lives</p>
                  </motion.div>

                  {/* Navigation Links */}
                  <motion.nav
                    className="space-y-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {navLinks.map((link) => (
                      <motion.a
                        key={link.id}
                        href={link.href}
                        onClick={() => handleLinkClick(link.id)}
                        variants={itemVariants}
                        className={`block px-6 py-4 rounded-2xl transition-all duration-300 text-lg font-semibold ${
                          activeLink === link.id
                            ? 'bg-gradient-to-r from-brand-accent/20 to-amber-600/20 text-brand-accent border border-brand-accent/30'
                            : 'text-brand-paragraph hover:text-brand-accent hover:bg-brand-accent/5'
                        }`}
                        whileHover={{ x: 8 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {link.label}
                      </motion.a>
                    ))}
                  </motion.nav>
                </div>

                {/* Bottom Section */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  {/* CTA Button */}
                  <motion.button
                    onClick={handleGetConsultationClick}
                    className="w-full px-6 py-4 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold rounded-lg text-lg transition-all duration-300 hover:shadow-lg"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Consultation
                  </motion.button>

                  {/* Contact Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      onClick={handleCallClick}
                      className="px-4 py-3 bg-brand-secondary border border-brand-accent/30 text-brand-text font-semibold rounded-lg hover:bg-brand-accent/10 transition-all duration-300 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>📞</span>
                      <span className="hidden sm:inline">Call</span>
                    </motion.button>

                    <motion.button
                      onClick={handleWhatsAppClick}
                      className="px-4 py-3 bg-brand-secondary border border-brand-accent/30 text-brand-text font-semibold rounded-lg hover:bg-brand-accent/10 transition-all duration-300 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366]">
                        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l6.29-.97C9.95 21.63 10.99 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.41 0-2.73-.36-3.88-.99l-.28-.15-2.89.44.44-2.89-.15-.28C4.36 14.73 4 13.41 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"></path>
                      </svg>
                      <span className="hidden sm:inline">WhatsApp</span>
                    </motion.button>
                  </div>

                  {/* Social Links */}
                  <div className="pt-4 border-t border-brand-accent/20">
                    <p className="text-brand-paragraph text-xs uppercase tracking-widest mb-4">Follow Us</p>
                    <div className="flex gap-3">
                      <motion.a
                        href="https://www.facebook.com/share/1Q5Bhc8NX2/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-brand-secondary hover:bg-brand-accent/20 flex items-center justify-center transition-colors duration-300 border border-brand-accent/20"
                        aria-label="Facebook"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="text-lg">f</span>
                      </motion.a>
                      <motion.a
                        href="https://www.instagram.com/rainteriorexperts?igsh=bGF0bTBrY2dvd3do"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-brand-secondary hover:bg-brand-accent/20 flex items-center justify-center transition-colors duration-300 border border-brand-accent/20"
                        aria-label="Instagram"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="text-lg">📷</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
