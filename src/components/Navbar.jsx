import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import logoImage from '../assets/images/logo.svg';

const Navbar = ({ onMenuClick }) => {
  const [activeLink, setActiveLink] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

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
  };

  const handleGetConsultationClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setActiveLink('contact');
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveLink('home');
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-brand-secondary/95 backdrop-blur-md shadow-md border-b border-brand-accent/10'
          : 'bg-brand-secondary/80 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Left */}
          <motion.div
            onClick={handleLogoClick}
            className="flex items-center gap-2 cursor-pointer group flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={logoImage}
              alt="R A Interior Logo"
              className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-lg font-bold font-montserrat text-brand-accent leading-tight">R A Interior</span>
              <span className="text-xs uppercase tracking-widest text-brand-paragraph">Experts</span>
            </div>
          </motion.div>

          {/* Desktop Links - Center */}
          <ul className="hidden lg:flex items-center gap-12 flex-1 justify-center">
            {navLinks.map((link, index) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  className="relative font-inter text-sm font-medium text-brand-paragraph hover:text-brand-text transition-colors duration-300 group"
                >
                  {link.label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-brand-accent to-amber-600"
                    initial={{ width: 0 }}
                    animate={{ width: activeLink === link.id ? '100%' : '0%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-brand-accent to-amber-600"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* CTA Button & Hamburger - Right */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <motion.button
              onClick={handleGetConsultationClick}
              className="hidden sm:block px-6 py-2.5 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold rounded-lg text-sm transition-all duration-300 hover:shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Consultation
            </motion.button>

            <motion.button
              onClick={onMenuClick}
              className="lg:hidden flex flex-col gap-1.5 p-2 group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open menu"
            >
              <motion.span
                className="w-6 h-0.5 bg-brand-accent block rounded-full"
                whileHover={{ width: 28 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-brand-accent block rounded-full"
                whileHover={{ width: 28 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-brand-accent block rounded-full"
                whileHover={{ width: 28 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
