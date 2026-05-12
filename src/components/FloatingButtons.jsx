import { useState } from 'react';
import { motion } from 'framer-motion';

const FloatingButtons = () => {
  const [showWhatsAppLabel, setShowWhatsAppLabel] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40 hidden md:flex">
      {/* WhatsApp Button */}
      <motion.div
        className="relative"
        onMouseEnter={() => setShowWhatsAppLabel(true)}
        onMouseLeave={() => setShowWhatsAppLabel(false)}
      >
        {showWhatsAppLabel && (
          <motion.span
            className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
          >
            WhatsApp
          </motion.span>
        )}
        <motion.a
          href="https://wa.me/971559236455?text=Hello%2C%20I%20am%20interested%20in%20renovation%20services%20in%20Dubai."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-soft flex items-center justify-center hover:shadow-soft-lg transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="WhatsApp us"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l6.29-.97C9.95 21.63 10.99 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.41 0-2.73-.36-3.88-.99l-.28-.15-2.89.44.44-2.89-.15-.28C4.36 14.73 4 13.41 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"></path>
          </svg>
        </motion.a>
      </motion.div>
    </div>
  );
};

export default FloatingButtons;
