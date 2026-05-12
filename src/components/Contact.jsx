import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Please enter your email');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email');
      return false;
    }
    if (!formData.phone.trim()) {
      setError('Please enter your phone number');
      return false;
    }
    if (!formData.message.trim()) {
      setError('Please enter your message');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://formspree.io/f/xeenlqdr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Form submission error:', err);
    } finally {
      setLoading(false);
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="contact" className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-bg">
      {/* Subtle Glow Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-accent/2 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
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
            Get In Touch
          </motion.span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6">
            Let's Build Your <span className="bg-gradient-to-r from-brand-accent to-amber-600 bg-clip-text text-transparent">Dream Space</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-brand-paragraph max-w-2xl mx-auto px-2">
            Ready to transform your space? Reach out and our experts will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-start w-full">
          {/* LEFT - Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center bg-brand-secondary rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 border border-brand-accent/20 w-full"
          >
            {/* Heading */}
            <motion.h3
              className="text-xl sm:text-2xl md:text-3xl font-montserrat font-bold text-brand-text mb-4 sm:mb-6 md:mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Contact Information
            </motion.h3>

            {/* Contact Details */}
            <motion.div
              className="space-y-3 sm:space-y-4 md:space-y-5 mb-6 sm:mb-8 md:mb-10"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: '📞', label: 'Phone', value: '+971 55 923 6455', link: 'tel:+971559236455' },
                { icon: '📍', label: 'Location', value: 'Dubai, UAE', link: null },
                { icon: '✉️', label: 'Email', value: 'rainteriorsupport@gmail.com', link: 'mailto:rainteriorsupport@gmail.com' },
                { icon: '🕐', label: 'Hours', value: 'Mon – Sat: 9:00 AM – 7:00 PM', link: null }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-3 sm:gap-4 group"
                >
                  <div className="text-2xl sm:text-3xl mt-0.5 flex-shrink-0">{item.icon}</div>
                  <div className="min-w-0">
                    <h4 className="text-brand-accent font-semibold uppercase tracking-wider text-xs sm:text-sm mb-0.5 sm:mb-1">
                      {item.label}
                    </h4>
                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-brand-text/80 hover:text-brand-accent transition-colors duration-300 text-sm sm:text-base break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-brand-text/80 text-sm sm:text-base">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-brand-paragraph uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">Follow Us</p>
              <div className="flex gap-3 sm:gap-4">
                <motion.a
                  href="https://www.facebook.com/share/1Q5Bhc8NX2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-secondary border border-brand-accent/20 flex items-center justify-center hover:bg-brand-accent/20 hover:border-brand-accent/40 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg sm:text-xl">f</span>
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/rainteriorexperts?igsh=bGF0bTBrY2dvd3do"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-secondary border border-brand-accent/20 flex items-center justify-center hover:bg-brand-accent/20 hover:border-brand-accent/40 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg sm:text-xl">📷</span>
                </motion.a>
                <motion.a
                  href="https://wa.me/971559236455"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] border border-[#25D366]/20 flex items-center justify-center hover:bg-[#20BA5A] hover:border-[#20BA5A]/40 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="sm:w-6 sm:h-6">
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l6.29-.97C9.95 21.63 10.99 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.41 0-2.73-.36-3.88-.99l-.28-.15-2.89.44.44-2.89-.15-.28C4.36 14.73 4 13.41 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"></path>
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT - Formspree Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-brand-secondary border border-brand-accent/20 rounded-lg sm:rounded-xl md:rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg hover:border-brand-accent/40 transition-all duration-300"
          >
            {/* Success Message */}
            {submitted && (
              <motion.div
                className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-700"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <span className="text-2xl">✓</span>
                <div>
                  <p className="font-semibold">Message sent successfully!</p>
                  <p className="text-sm">We'll get back to you within 24 hours.</p>
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="text-2xl">⚠️</span>
                <p className="font-semibold">{error}</p>
              </motion.div>
            )}

            <form className="space-y-3 sm:space-y-4 md:space-y-5" onSubmit={handleSubmit}>
              {/* Name & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-xs sm:text-sm font-semibold text-brand-accent uppercase tracking-wider mb-1.5 sm:mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="w-full bg-brand-secondary border border-brand-accent/20 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-brand-text placeholder-brand-paragraph/50 focus:outline-none focus:border-brand-accent focus:bg-brand-white focus:shadow-lg focus:shadow-brand-accent/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-xs sm:text-sm font-semibold text-brand-accent uppercase tracking-wider mb-1.5 sm:mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+971 XX XXX XXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="w-full bg-brand-secondary border border-brand-accent/20 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-brand-text placeholder-brand-paragraph/50 focus:outline-none focus:border-brand-accent focus:bg-brand-white focus:shadow-lg focus:shadow-brand-accent/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </motion.div>
              </div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-xs sm:text-sm font-semibold text-brand-accent uppercase tracking-wider mb-1.5 sm:mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full bg-brand-secondary border border-brand-accent/20 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-brand-text placeholder-brand-paragraph/50 focus:outline-none focus:border-brand-accent focus:bg-brand-white focus:shadow-lg focus:shadow-brand-accent/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-xs sm:text-sm font-semibold text-brand-accent uppercase tracking-wider mb-1.5 sm:mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  rows="4"
                  className="w-full bg-brand-secondary border border-brand-accent/20 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-brand-text placeholder-brand-paragraph/50 focus:outline-none focus:border-brand-accent focus:bg-brand-white focus:shadow-lg focus:shadow-brand-accent/20 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-brand-accent to-amber-600 text-brand-white font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="inline-block"
                    >
                      ⏳
                    </motion.span>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span>→</span>
                  </>
                )}
              </motion.button>

              {/* Privacy Notice */}
              <p className="text-xs text-brand-paragraph text-center">
                We respect your privacy. Your information will only be used to respond to your inquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
