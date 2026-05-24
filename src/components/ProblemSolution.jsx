import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { beforeAfter } from '../data/products';

export default function ProblemSolution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [showAfter, setShowAfter] = useState(false);

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-orange-100/20 to-pink-100/20 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full mb-4">
            Transformasi
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Before <span className="text-orange-500">&</span> After
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Perbandingan sebelum dan sesudah perancangan brand identity
          </p>
        </motion.div>

        {/* Toggle button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <button
            onClick={() => setShowAfter(!showAfter)}
            className="group flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-lg border border-orange-100 hover:border-orange-300 transition-all duration-300"
          >
            <span className={`font-semibold transition-colors ${!showAfter ? 'text-red-500' : 'text-gray-400'}`}>
              Before
            </span>
            <div className="relative w-14 h-7 bg-gray-100 rounded-full cursor-pointer">
              <motion.div
                className="absolute top-0.5 w-6 h-6 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 shadow-md"
                animate={{ left: showAfter ? '30px' : '2px' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </div>
            <span className={`font-semibold transition-colors ${showAfter ? 'text-green-500' : 'text-gray-400'}`}>
              After
            </span>
          </button>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Before */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`p-8 rounded-3xl border-2 transition-all duration-500 ${
              !showAfter
                ? 'border-red-200 bg-red-50/50 shadow-xl shadow-red-100/30 scale-105'
                : 'border-gray-100 bg-white/50 scale-95 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <X className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Sebelum</h3>
            </div>
            <ul className="space-y-4">
              {beforeAfter.before.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={isInView ? { x: 0, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 w-2 h-2 rounded-full bg-red-300 shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className={`p-8 rounded-3xl border-2 transition-all duration-500 ${
              showAfter
                ? 'border-green-200 bg-green-50/50 shadow-xl shadow-green-100/30 scale-105'
                : 'border-gray-100 bg-white/50 scale-95 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Sesudah</h3>
            </div>
            <ul className="space-y-4">
              {beforeAfter.after.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ x: 20, opacity: 0 }}
                  animate={isInView ? { x: 0, opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1">
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="text-gray-600">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Arrow indicator */}
        <motion.div
          className="flex justify-center mt-8"
          animate={{ x: showAfter ? 20 : -20 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <ArrowRight className={`w-8 h-8 transition-colors duration-300 ${showAfter ? 'text-green-500' : 'text-red-400'}`} />
        </motion.div>
      </div>
    </section>
  );
}
