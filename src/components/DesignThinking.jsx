import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Target, Lightbulb, Layers, CheckCircle } from 'lucide-react';
import { designThinkingSteps } from '../data/products';

const iconMap = { Heart, Target, Lightbulb, Layers, CheckCircle };

export default function DesignThinking() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  // Scroll-driven progress for the timeline line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section id="process" className="py-24 px-4 bg-gradient-to-b from-green-50/30 to-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-80 h-80 bg-gradient-to-br from-yellow-100/30 to-transparent rounded-full blur-3xl" />

      <div ref={sectionRef} className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-700 text-sm font-semibold rounded-full mb-4">
            Proses Desain
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Proses Perancangan Berbasis{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Design Thinking
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line background */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gray-100" />
          {/* Animated progress line */}
          <motion.div
            className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 w-0.5 bg-gradient-to-b from-orange-400 via-pink-400 to-green-400"
            style={{ height: lineHeight }}
          />

          {/* Steps */}
          <div className="space-y-12 md:space-y-16">
            {designThinkingSteps.map((step, i) => {
              const Icon = iconMap[step.icon] || Heart;
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={step.id}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Circle indicator */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      whileInView={{ scale: [0.5, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      className="p-6 bg-white rounded-2xl shadow-lg border border-gray-50 hover:shadow-xl transition-shadow"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`text-sm font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                          Step {step.id}
                        </span>
                        <div className={`h-px flex-1 bg-gradient-to-r ${step.color} opacity-20`} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
