import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';

// Import images
import img11 from '../assets/images/11.png.jpeg';
import img12 from '../assets/images/12.png.jpeg';
import img13 from '../assets/images/13.png.jpeg';
import img14 from '../assets/images/14.png.jpeg';
import img15 from '../assets/images/15.png.jpeg';
import img16 from '../assets/images/16.png.jpeg';
import img17 from '../assets/images/17.png.jpeg';
import img18 from '../assets/images/18.png.jpeg';
import img19 from '../assets/images/19.png.jpeg';
import img20 from '../assets/images/20.png.jpeg';
import img21 from '../assets/images/21.png.jpeg';
import img22 from '../assets/images/22.png.jpeg';
import img23 from '../assets/images/23.png.jpeg';
import img24 from '../assets/images/24.png.jpeg';
import img25 from '../assets/images/25.png.jpeg';
import img26 from '../assets/images/26.png.jpeg';
import img27 from '../assets/images/27.png.jpeg';
import img28 from '../assets/images/28.png.jpeg';
import img29 from '../assets/images/29.png.jpeg';
import img30 from '../assets/images/30.png.jpeg';
import img31 from '../assets/images/31.png.jpeg';
import img32 from '../assets/images/32.png.jpeg';
import img33 from '../assets/images/33.png.jpeg';
import img34 from '../assets/images/34.png.jpeg';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      title: 'Luxury Villa Transformation',
      category: 'Residential',
      location: 'Dubai Hills Estate',
      description: 'Complete renovation of a 5-bedroom villa with modern luxury interiors',
      fullDescription: 'This stunning villa renovation showcases our expertise in blending contemporary design with timeless elegance. We transformed every space to maximize natural light, create seamless indoor-outdoor flow, and incorporate smart home technology throughout.',
      area: '6,500 sq ft',
      duration: '4 months',
      clientType: 'Private Homeowner',
      style: 'Modern Luxury',
      mainImage: img11,
      beforeImage: img12,
      thumbnails: [img13, img14],
      features: [
        'Open-concept living spaces with floor-to-ceiling windows',
        'Custom Italian marble flooring throughout',
        'Smart home automation system',
        'Designer kitchen with premium appliances',
        'Luxury master suite with spa-like bathroom',
        'Landscaped outdoor entertainment area'
      ]
    },
    {
      title: 'Modern Apartment',
      category: 'Residential',
      location: 'Palm Jumeirah',
      description: 'Minimalist design with smart home integration',
      fullDescription: 'A sleek, minimalist apartment that proves less is more. Clean lines, neutral tones, and integrated technology create a serene living environment that\'s both beautiful and highly functional.',
      area: '2,400 sq ft',
      duration: '2 months',
      clientType: 'Young Professional',
      style: 'Minimalist',
      mainImage: img27,
      beforeImage: img28,
      thumbnails: [img29, img30],
      features: [
        'Minimalist design with clean lines',
        'Integrated smart home system',
        'Hidden storage solutions',
        'Neutral color palette with accent lighting',
        'Multi-functional furniture',
        'Balcony with sea views'
      ]
    },
    {
      title: 'Marina Penthouse',
      category: 'Residential',
      location: 'Dubai Marina',
      description: 'High-end penthouse interior with panoramic views',
      fullDescription: 'An ultra-luxury penthouse that maximizes the breathtaking marina views while creating intimate, sophisticated living spaces. Every detail was carefully curated to reflect the owner\'s refined taste and lifestyle.',
      area: '4,800 sq ft',
      duration: '3 months',
      clientType: 'Private Homeowner',
      style: 'Ultra-Modern',
      mainImage: img19,
      beforeImage: img20,
      thumbnails: [img21, img22],
      features: [
        'Floor-to-ceiling glass walls with marina views',
        'Custom-designed furniture pieces',
        'Wine cellar with climate control',
        'Home theater with acoustic treatment',
        'Spa-inspired master bathroom with steam room',
        'Private terrace with outdoor kitchen'
      ]
    },
    {
      title: 'Executive Office Suite',
      category: 'Commercial',
      location: 'Business Bay',
      description: 'Contemporary office space design for a leading tech company',
      fullDescription: 'A cutting-edge workspace designed to inspire creativity and collaboration. We created flexible work zones, private meeting rooms, and breakout areas that reflect the company\'s innovative culture while maintaining professional sophistication.',
      area: '3,200 sq ft',
      duration: '2 months',
      clientType: 'Corporate',
      style: 'Contemporary',
      mainImage: img15,
      beforeImage: img16,
      thumbnails: [img17, img18],
      features: [
        'Open-plan collaborative workspaces',
        'Acoustic ceiling panels for noise reduction',
        'Ergonomic furniture and standing desks',
        'Modern conference rooms with AV systems',
        'Breakout zones with casual seating',
        'Energy-efficient LED lighting throughout'
      ]
    },
    {
      title: 'Restaurant Interior',
      category: 'Commercial',
      location: 'JBR Walk',
      description: 'Upscale dining experience with coastal theme',
      fullDescription: 'A sophisticated restaurant design that captures the essence of coastal dining. Natural materials, ocean-inspired colors, and thoughtful lighting create an ambiance that enhances the culinary experience.',
      area: '2,800 sq ft',
      duration: '3 months',
      clientType: 'Restaurant Owner',
      style: 'Coastal Contemporary',
      mainImage: img31,
      beforeImage: img32,
      thumbnails: [img33, img34],
      features: [
        'Coastal-inspired color scheme',
        'Custom-designed dining furniture',
        'Open kitchen concept',
        'Ambient lighting design',
        'Outdoor terrace seating',
        'Bar area with premium finishes'
      ]
    },
    {
      title: 'Boutique Hotel Renovation',
      category: 'Hospitality',
      location: 'Downtown Dubai',
      description: 'Elegant hotel renovation with 25 luxury suites',
      fullDescription: 'A complete transformation of a boutique hotel, creating a unique guest experience that combines Arabian hospitality with contemporary luxury. Each suite was individually designed to offer a distinctive character.',
      area: '12,000 sq ft',
      duration: '6 months',
      clientType: 'Hospitality Group',
      style: 'Luxury Contemporary',
      mainImage: img23,
      beforeImage: img24,
      thumbnails: [img25, img26],
      features: [
        '25 uniquely designed luxury suites',
        'Elegant lobby with custom chandelier',
        'Rooftop restaurant and bar',
        'Spa and wellness center',
        'Business center and meeting rooms',
        'Curated art collection throughout'
      ]
    },
    {
      title: 'Contemporary Kitchen Renovation',
      category: 'Residential',
      location: 'Emirates Hills',
      description: 'Modern kitchen with premium appliances and smart storage',
      fullDescription: 'A sophisticated kitchen renovation featuring state-of-the-art appliances, custom cabinetry, and innovative storage solutions. The design maximizes functionality while maintaining a sleek, contemporary aesthetic that complements the home\'s overall design.',
      area: '800 sq ft',
      duration: '1.5 months',
      clientType: 'Private Homeowner',
      style: 'Contemporary',
      mainImage: 'https://images.unsplash.com/photo-1618832515490-e181c4794a45?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      beforeImage: img30,
      thumbnails: [img31, img32],
      features: [
        'Premium German appliances',
        'Custom Italian cabinetry',
        'Quartz countertops with waterfall edge',
        'Integrated smart lighting',
        'Hidden storage solutions',
        'Professional-grade ventilation system'
      ]
    },
    {
      title: 'Luxury Spa & Wellness Center',
      category: 'Commercial',
      location: 'Al Baraka',
      description: 'Serene wellness retreat with spa facilities',
      fullDescription: 'A tranquil spa and wellness center designed to provide the ultimate relaxation experience. The space features calming colors, natural materials, and ambient lighting to create a sanctuary away from the bustling city.',
      area: '4,500 sq ft',
      duration: '4 months',
      clientType: 'Wellness Business',
      style: 'Zen Contemporary',
      mainImage: 'https://images.pexels.com/photos/8089171/pexels-photo-8089171.jpeg?w=1200&h=800&fit=crop',
      beforeImage: 'https://images.pexels.com/photos/8089171/pexels-photo-8089171.jpeg?w=1200&h=800&fit=crop',
      thumbnails: [
        'https://images.pexels.com/photos/8089171/pexels-photo-8089171.jpeg?w=600&h=400&fit=crop',
        'https://images.pexels.com/photos/8089171/pexels-photo-8089171.jpeg?w=600&h=400&fit=crop'
      ],
      features: [
        'Treatment rooms with ambient lighting',
        'Sauna and steam room facilities',
        'Relaxation lounge with water features',
        'Meditation and yoga studio',
        'Premium spa equipment',
        'Organic material finishes throughout'
      ]
    },
  ];

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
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
      <section id="projects" className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-secondary">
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
              Our Portfolio
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6">
              Premium <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Project Showcase</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-brand-paragraph max-w-2xl mx-auto px-2">
              Luxury renovations that transform spaces into architectural masterpieces
            </p>
          </motion.div>

          {/* Projects Grid - Professional Card Layout */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            role="list"
          >
            {projects.map((project, index) => (
              <motion.article
                key={index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl cursor-pointer h-64 sm:h-72 md:h-80 lg:h-96"
                onClick={() => handleViewDetails(project)}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                role="listitem"
              >
                {/* Image Container */}
                <div className="relative w-full h-full overflow-hidden">
                  {/* Main Image */}
                  <motion.img
                    src={project.mainImage}
                    alt={`${project.title} - ${project.category} project in ${project.location}`}
                    className="w-full h-full object-cover"
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Dark Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/50 to-transparent"
                    animate={{ opacity: 0.5 }}
                    whileHover={{ opacity: 0.7 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                  />

                  {/* Content Overlay - Always Visible */}
                  <motion.div
                    className="absolute inset-0 flex flex-col justify-between p-6 z-10"
                  >
                    {/* Top - Category Badge */}
                    <motion.div
                      className="flex justify-between items-start"
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <motion.span
                        className="inline-block px-3 py-1 bg-brand-accent text-brand-bg text-xs font-semibold rounded-full"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.3 }}
                      >
                        {project.category}
                      </motion.span>
                      <motion.div
                        className="text-white/60 group-hover:text-white transition-colors"
                        whileHover={{ scale: 1.2 }}
                        aria-hidden="true"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7M17 7H7M17 7V17"></path>
                        </svg>
                      </motion.div>
                    </motion.div>

                    {/* Bottom - Title & Location */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                    >
                      <motion.h3
                        className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-montserrat font-bold text-brand-white mb-2 sm:mb-3"
                        initial={{ y: 10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25, duration: 0.3 }}
                      >
                        {project.title}
                      </motion.h3>
                      <motion.div
                        className="flex items-center gap-2 text-brand-white/80 text-xs sm:text-sm"
                        initial={{ y: 10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.3 }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>{project.location}</span>
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Border Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-brand-accent/0 pointer-events-none"
                    animate={{ borderColor: 'rgba(214, 185, 140, 0)' }}
                    whileHover={{ borderColor: 'rgba(214, 185, 140, 0.4)' }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                  />
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <p className="text-brand-paragraph mb-6 text-lg">Inspired by our portfolio?</p>
            <motion.button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Luxury Project
            </motion.button>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

export default Projects;
