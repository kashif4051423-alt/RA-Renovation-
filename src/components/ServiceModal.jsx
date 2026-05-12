import { motion, AnimatePresence } from 'framer-motion';

const ServiceModal = ({ isOpen, onClose, service }) => {
  if (!service) return null;

  const serviceDetails = {
    'Interior Design': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
      title: 'Interior Design',
      description: 'Bespoke interior design solutions that reflect your style and enhance functionality.',
      features: [
        'Space planning and layout optimization',
        'Color scheme and material selection',
        'Furniture and decor curation',
        'Lighting design',
        '3D visualization and renderings',
        'Project management and execution'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    },
    'Complete Renovation': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9h12M6 9l1.5-4.5h9l1.5 4.5M6 9v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"></path>
          <line x1="10" y1="14" x2="14" y2="14"></line>
        </svg>
      ),
      title: 'Complete Renovation',
      description: 'Full-scale renovation services transforming your space into a modern masterpiece.',
      features: [
        'Structural modifications',
        'Electrical and plumbing work',
        'Flooring and wall treatments',
        'Ceiling and lighting installation',
        'Painting and finishing',
        'Quality assurance and handover'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    },
    'Custom Furniture': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 4h12v10H6z"></path>
          <rect x="4" y="14" width="16" height="6" rx="1"></rect>
          <line x1="6" y1="4" x2="6" y2="2"></line>
          <line x1="18" y1="4" x2="18" y2="2"></line>
        </svg>
      ),
      title: 'Custom Furniture',
      description: 'Handcrafted furniture pieces designed to perfectly complement your interior.',
      features: [
        'Custom design consultation',
        'Premium material selection',
        'Bespoke craftsmanship',
        'Upholstery and finishing',
        'Delivery and installation',
        'Warranty and maintenance'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    },
    'Project Management': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      ),
      title: 'Project Management',
      description: 'Professional oversight ensuring your project stays on schedule and budget.',
      features: [
        'Project planning and budgeting',
        'Vendor and contractor coordination',
        'Quality control and inspections',
        'Timeline management',
        'Regular progress reports',
        'Issue resolution and support'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    },
    'Consultation Services': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <circle cx="9" cy="10" r="1"></circle>
          <circle cx="12" cy="10" r="1"></circle>
          <circle cx="15" cy="10" r="1"></circle>
        </svg>
      ),
      title: 'Design Consultation',
      description: 'Expert advice and guidance for your renovation and design needs.',
      features: [
        'Initial site assessment',
        'Design concept development',
        'Budget estimation',
        'Material recommendations',
        'Timeline planning',
        'Follow-up support'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    },
    'Maintenance & Support': {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="1"></circle>
          <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"></path>
        </svg>
      ),
      title: 'Maintenance Services',
      description: 'Ongoing maintenance to keep your space looking pristine.',
      features: [
        'Regular cleaning and upkeep',
        'Minor repairs and touch-ups',
        'Seasonal maintenance',
        'Preventive care',
        'Emergency repairs',
        'Warranty support'
      ],
      price: 'Custom Quote',
      duration: 'Depends on project scope'
    }
  };

  const details = serviceDetails[service] || serviceDetails['Interior Design'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-brand-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-brand-accent to-amber-600 p-6 sm:p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-brand-white">
                  {details.icon}
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-montserrat font-bold text-brand-white">
                    {details.title}
                  </h2>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                className="text-brand-white hover:scale-110 transition-transform"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Description */}
              <div>
                <p className="text-lg text-brand-paragraph leading-relaxed">
                  {details.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl font-montserrat font-bold text-brand-text mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {details.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-brand-accent font-bold mt-1">✓</span>
                      <span className="text-brand-paragraph">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing and Duration */}
              <div className="grid sm:grid-cols-2 gap-4 p-4 bg-brand-secondary rounded-lg">
                <div>
                  <p className="text-sm text-brand-paragraph mb-1">Pricing</p>
                  <p className="text-lg font-semibold text-brand-accent">{details.price}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-paragraph mb-1">Duration</p>
                  <p className="text-lg font-semibold text-brand-text">{details.duration}</p>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }
                }}
                className="w-full px-6 py-3 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceModal;
