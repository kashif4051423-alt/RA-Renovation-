import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-brand-white border border-brand-accent/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-96 overflow-hidden">
              {/* Close Button - On Image */}
              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 p-2 bg-brand-white/90 hover:bg-brand-white rounded-full transition-all duration-300 backdrop-blur-sm shadow-lg"
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close modal"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-text">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>
              <img
                src={project.mainImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-white via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 bg-brand-accent text-brand-white text-xs font-semibold rounded-full mb-3">
                  {project.category}
                </span>
                <h2 className="text-4xl font-montserrat font-bold text-brand-text mb-2">
                  {project.title}
                </h2>
                <div className="flex items-center gap-2 text-brand-paragraph">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {project.location}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 md:p-8">
              {/* Description */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-brand-accent mb-3 sm:mb-4">Project Overview</h3>
                <p className="text-brand-paragraph leading-relaxed text-sm sm:text-base">
                  {project.fullDescription}
                </p>
              </div>

              {/* Project Details */}
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-brand-accent/20">
                <div>
                  <h4 className="text-brand-accent font-semibold mb-3 sm:mb-4 text-sm">Project Details</h4>
                  <div className="space-y-2 sm:space-y-3">
                    <div>
                      <p className="text-brand-paragraph text-xs">Area</p>
                      <p className="text-brand-text font-semibold text-sm">{project.area}</p>
                    </div>
                    <div>
                      <p className="text-brand-paragraph text-xs">Duration</p>
                      <p className="text-brand-text font-semibold text-sm">{project.duration}</p>
                    </div>
                    <div>
                      <p className="text-brand-paragraph text-xs">Client Type</p>
                      <p className="text-brand-text font-semibold text-sm">{project.clientType}</p>
                    </div>
                    <div>
                      <p className="text-brand-paragraph text-xs">Design Style</p>
                      <p className="text-brand-text font-semibold text-sm">{project.style}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-brand-accent font-semibold mb-3 sm:mb-4 text-sm">Key Features</h4>
                  <ul className="space-y-1 sm:space-y-2">
                    {project.features?.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-brand-paragraph text-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-accent flex-shrink-0 mt-0.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Gallery */}
              {(project.beforeImage || project.thumbnails) && (
                <div>
                  <h4 className="text-brand-accent font-semibold mb-4">Before & After Gallery</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.beforeImage && (
                      <motion.div
                        className="rounded-lg overflow-hidden h-40"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="relative h-full">
                          <img
                            src={project.beforeImage}
                            alt="Before"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 to-transparent flex items-end">
                            <span className="text-white font-semibold text-sm p-2">Before</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {project.thumbnails && project.thumbnails.map((thumb, index) => (
                      <motion.div
                        key={index}
                        className="rounded-lg overflow-hidden h-40"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="relative h-full">
                          <img
                            src={thumb}
                            alt={`After ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 to-transparent flex items-end">
                            <span className="text-white font-semibold text-sm p-2">After</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
