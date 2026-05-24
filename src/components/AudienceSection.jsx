import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Baby, GraduationCap, Briefcase, Users, Heart, Leaf, ShieldCheck, BadgeCheck, Snowflake } from 'lucide-react';
import { targetAudience, advantages } from '../data/products';

const audienceIconMap = {
  Baby,
  GraduationCap,
  Briefcase,
  Users,
  Heart,
};

const advantageIconMap = {
  Leaf,
  Snowflake,
  ShieldCheck,
  BadgeCheck,
};

export default function AudienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="advantages" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-cyan-100/20 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        {/* Advantages */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
            Keunggulan
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Kenapa Harus{' '}
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              BNS Smoothies?
            </span>
          </h2>
        </motion.div>

        {/* Advantage cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {advantages.map((item, i) => {
            const Icon = advantageIconMap[item.icon] || Leaf;
            return (
              <motion.div
                key={item.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="group p-6 bg-white rounded-2xl shadow-md border border-gray-50 hover:shadow-xl hover:border-green-100 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-green-100 to-emerald-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-green-600" />
                </div>
                <p className="font-bold text-gray-700 mb-2">{item.title}</p>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Target audience */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 text-sm font-semibold rounded-full mb-4">
            Target Audiens
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800">
            Untuk Semua Kalangan di{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Kotabumi Tangerang
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {targetAudience.map((audience, i) => {
            const Icon = audienceIconMap[audience.icon] || Users;
            return (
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
                  className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-cyan-100 to-blue-50 flex items-center justify-center mb-3"
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                >
                  <Icon className="w-6 h-6 text-cyan-600" />
                </motion.div>
                <p className="font-bold text-gray-700 text-sm mb-1">{audience.label}</p>
                <p className="text-[11px] text-gray-400">{audience.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
