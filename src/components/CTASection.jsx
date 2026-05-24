import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Citrus, Cherry } from 'lucide-react';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-pink-50 to-green-50" />
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-200/30 rounded-full blur-2xl animate-blob" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-200/30 rounded-full blur-2xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/4 w-36 h-36 bg-green-200/30 rounded-full blur-2xl animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto relative text-center">
        {/* Floating icons */}
        <motion.div
          className="absolute -top-8 left-10 opacity-40"
          animate={{ y: [-5, 5, -5], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Citrus className="w-10 h-10 text-orange-400" />
        </motion.div>
        <motion.div
          className="absolute -top-4 right-10 opacity-40"
          animate={{ y: [5, -5, 5], rotate: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
        >
          <Cherry className="w-8 h-8 text-pink-400" />
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-black text-gray-800 leading-tight">
            Rasakan Kesegaran{' '}
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-green-500 bg-clip-text text-transparent">
              BNS Smoothies
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
        >
          Smoothies buah asli dengan rasa yang segar dan menyehatkan. Pesan sekarang dan nikmati kelezatan buah pilihan langsung dari Kotabumi Tangerang.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#order"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-full shadow-lg shadow-orange-200/50 hover:shadow-xl hover:shadow-orange-300/50 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Pesan Sekarang</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#variants"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#variants')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 border-2 border-green-300 text-green-600 font-bold rounded-full hover:bg-green-50 transition-all duration-300 hover:scale-105 hover:border-green-400"
          >
            Lihat Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
