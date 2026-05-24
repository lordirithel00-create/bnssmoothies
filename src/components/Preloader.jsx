import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-pink-50"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Floating fruits background */}
          <motion.div
            className="absolute top-10 left-10 text-6xl"
            animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🥭
          </motion.div>
          <motion.div
            className="absolute top-20 right-20 text-5xl"
            animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
          >
            🍓
          </motion.div>
          <motion.div
            className="absolute bottom-20 left-20 text-5xl"
            animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.6 }}
          >
            🥑
          </motion.div>
          <motion.div
            className="absolute bottom-10 right-10 text-6xl"
            animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: 0.9 }}
          >
            🍈
          </motion.div>

          {/* Center content */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
              className="mb-4"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-orange-400 via-pink-400 to-green-400 flex items-center justify-center shadow-xl">
                <span className="text-4xl">🍹</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-500 via-pink-500 to-green-500 bg-clip-text text-transparent"
            >
              BNS Smoothies
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-3 text-lg text-gray-500 font-medium"
            >
              Fresh Fruit Identity
            </motion.p>

            {/* Loading bar */}
            <motion.div
              className="mt-8 w-48 h-1.5 mx-auto bg-gray-100 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 1.2, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
