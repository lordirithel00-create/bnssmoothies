import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Leaf, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-green-100/50 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-orange-100/50 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
            Tentang Kami
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Smoothies Buah Asli dari
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent"> Kotabumi Tangerang</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Story */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-gray-600 leading-relaxed text-lg">
              BNS Smoothies menghadirkan minuman buah asli yang segar dan sehat untuk semua kalangan di Kotabumi Tangerang. Dibuat dari buah-buahan pilihan berkualitas, setiap gelas smoothies kami menawarkan kesegaran alami tanpa bahan pengawet.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed text-lg">
              Dengan 4 varian rasa favorit, BNS Smoothies hadir sebagai pilihan minuman sehat yang lezat untuk menemani aktivitas harianmu.
            </p>

            {/* Quick highlights */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-orange-50 rounded-2xl">
                <Sparkles className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">100% Buah Asli</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-2xl">
                <Leaf className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">Tanpa Pengawet</p>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-2xl">
                <Heart className="w-6 h-6 text-pink-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">Fresh Daily</p>
              </div>
            </div>
          </motion.div>

          {/* Right: BNS meaning card */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl p-8 border border-orange-100 shadow-xl shadow-orange-100/20">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Arti Nama BNS</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-200/50 group-hover:scale-110 transition-transform">
                    B
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">B = Nama Pemilik</p>
                    <p className="text-sm text-gray-500">Inisial nama pendiri brand</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-pink-200/50 group-hover:scale-110 transition-transform">
                    N
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">N = Nama Istri</p>
                    <p className="text-sm text-gray-500">Inisial nama istri pendiri</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-green-200/50 group-hover:scale-110 transition-transform">
                    S
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">S = Sejahtera</p>
                    <p className="text-sm text-gray-500">Harapan kesejahteraan keluarga</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full blur-sm opacity-60" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full blur-sm opacity-60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
