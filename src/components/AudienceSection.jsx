import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { targetAudience } from '../data/products';

export default function AudienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-cyan-100/20 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 text-sm font-semibold rounded-full mb-4">
            Target Audiens
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Untuk Semua Kalangan di{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Kotabumi Tangerang
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            BNS Smoothies ditujukan untuk masyarakat luas, mulai dari anak-anak, remaja, dewasa, hingga lansia. Visual brand dirancang agar terasa ramah, sehat, mudah diterima, dan menarik bagi berbagai kalangan.
          </p>
        </motion.div>

        {/* Audience cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {targetAudience.map((audience, i) => (
            <motion.div
              key={audience.label}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="group p-6 bg-white rounded-2xl shadow-md border border-gray-50 hover:shadow-xl hover:border-cyan-100 transition-all duration-300 text-center"
            >
              <motion.div
                className="text-4xl mb-3"
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
              >
                {audience.emoji}
              </motion.div>
              <p className="font-bold text-gray-700 text-sm mb-1">{audience.label}</p>
              <p className="text-[11px] text-gray-400">{audience.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
