import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Package, Droplets, Citrus, Leaf, Cherry, Apple } from 'lucide-react';
import { products } from '../data/products';

const fruitIcons = [Citrus, Leaf, Cherry, Apple];

export default function PackagingShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeVariant, setActiveVariant] = useState(0);

  const product = products[activeVariant];
  const FruitIcon = fruitIcons[activeVariant];

  const cupColors = [
    { from: '#f59e0b', to: '#f97316' },
    { from: '#10b981', to: '#059669' },
    { from: '#ec4899', to: '#e11d48' },
    { from: '#84cc16', to: '#65a30d' },
  ];

  return (
    <section id="packaging" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-100/30 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full mb-4">
            Produk Kami
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Smoothies Segar{' '}
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Siap Dinikmati
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Cup Mockup */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <motion.div
              key={activeVariant}
              initial={{ scale: 0.9, rotateY: -20, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative"
            >
              <div
                className="relative w-48 h-72 md:w-56 md:h-80 rounded-t-2xl rounded-b-[3rem] shadow-2xl overflow-hidden transition-all duration-500"
                style={{
                  background: `linear-gradient(135deg, ${cupColors[activeVariant].from}, ${cupColors[activeVariant].to})`,
                }}
              >
                <div className="absolute inset-3 rounded-t-xl rounded-b-[2.5rem] bg-white/20" />
                <div className="absolute inset-6 top-8 flex flex-col items-center justify-center text-center text-white">
                  <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center mb-3 shadow-inner">
                    <FruitIcon className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-black text-xl drop-shadow">BNS</p>
                  <p className="text-[10px] font-medium text-white/80 tracking-wider uppercase">
                    Fresh Fruit Smoothies
                  </p>
                  <div className="mt-3 w-full h-px bg-white/30" />
                  <p className="mt-3 font-bold text-sm">{product.fruit}</p>
                  <p className="mt-1 text-[9px] text-white/70 leading-tight">
                    {product.composition}
                  </p>
                  <p className="mt-2 text-[8px] text-white/60">{product.volume}</p>
                  <div className="mt-3 w-full h-px bg-white/30" />
                  <p className="mt-2 text-[7px] text-white/60 italic leading-tight">
                    Segar, Sehat, dan Siap Menemani Harimu
                  </p>
                </div>
                <div
                  className="absolute -top-8 right-10 w-3 h-20 rounded-full transform rotate-12 shadow-md"
                  style={{
                    background: `linear-gradient(to bottom, ${cupColors[activeVariant].from}88, ${cupColors[activeVariant].to})`,
                  }}
                />
                <div className="absolute top-0 left-4 w-8 h-full bg-gradient-to-r from-white/30 to-transparent rounded-full" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-black/10 rounded-full blur-md" />
            </motion.div>
          </motion.div>

          {/* Variant selector & info */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-2">Pilih Varian:</h3>
            <p className="text-gray-500 mb-6 text-sm">
              Klik untuk melihat detail produk sesuai varian
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {products.map((p, i) => {
                const Icon = fruitIcons[i];
                return (
                  <motion.button
                    key={p.id}
                    onClick={() => setActiveVariant(i)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 ${
                      activeVariant === i
                        ? `${p.borderColor} ${p.bgColor} shadow-lg`
                        : 'border-gray-100 bg-white hover:border-orange-100'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${activeVariant === i ? p.textColor : 'text-gray-400'}`} />
                    <span className={`font-semibold text-sm ${activeVariant === i ? p.textColor : 'text-gray-600'}`}>
                      {p.fruit}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <motion.div
              key={activeVariant}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`p-6 rounded-2xl ${product.bgColor} border ${product.borderColor}`}
            >
              <h4 className={`font-bold text-lg ${product.textColor}`}>{product.name}</h4>
              <p className="text-gray-600 mt-2">{product.description}</p>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Package className="w-4 h-4" /> {product.volume}
                </span>
                <span className="flex items-center gap-1">
                  <Droplets className="w-4 h-4" /> {product.composition}
                </span>
              </div>
              <p className={`mt-3 font-bold text-lg ${product.textColor}`}>{product.price}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
