import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Citrus, Leaf, Cherry, Apple } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-orange-200/40 to-yellow-200/40 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-rose-200/40 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-green-100/30 to-lime-100/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      {/* Floating fruit icon elements */}
      <motion.div
        className="absolute top-24 left-[10%] opacity-60"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -80]) }}
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Citrus className="w-14 h-14 md:w-18 md:h-18 text-orange-400" />
      </motion.div>
      <motion.div
        className="absolute top-32 right-[10%] opacity-60"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -60]) }}
        animate={{ y: [10, -10, 10], rotate: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <Cherry className="w-12 h-12 md:w-16 md:h-16 text-pink-400" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-[15%] opacity-60"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Leaf className="w-12 h-12 md:w-16 md:h-16 text-green-400" />
      </motion.div>
      <motion.div
        className="absolute bottom-24 right-[15%] opacity-60"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -70]) }}
        animate={{ y: [12, -12, 12], rotate: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        <Apple className="w-12 h-12 md:w-16 md:h-16 text-lime-400" />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y, scale, opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Cup mockup */}
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'backOut' }}
          className="mb-8"
        >
          <div className="relative w-32 h-44 md:w-40 md:h-52 mx-auto">
            {/* Cup shape */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-300 via-pink-300 to-green-300 rounded-t-xl rounded-b-3xl shadow-2xl overflow-hidden">
              <div className="absolute inset-2 bg-gradient-to-b from-white/60 to-white/20 rounded-t-lg rounded-b-2xl" />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                <p className="text-[8px] md:text-[10px] font-bold text-white drop-shadow">BNS</p>
                <p className="text-[6px] md:text-[7px] text-white/80">Smoothies</p>
              </div>
              {/* Straw */}
              <div className="absolute -top-6 right-6 w-2 h-16 bg-gradient-to-b from-green-400 to-green-600 rounded-full transform rotate-12" />
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight"
        >
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-green-500 bg-clip-text text-transparent">
            BNS Smoothies
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
        >
          Smoothies buah asli yang segar, sehat, dan penuh warna dari Kotabumi Tangerang.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#variants"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#variants')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-full shadow-lg shadow-orange-200/50 hover:shadow-xl hover:shadow-orange-300/50 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Lihat Menu</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#order"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 border-2 border-orange-300 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all duration-300 hover:scale-105 hover:border-orange-400"
          >
            Pesan Sekarang
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6 text-orange-400" />
      </motion.div>
    </section>
  );
}
