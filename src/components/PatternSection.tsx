'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function PatternSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center justify-center py-20 overflow-hidden">
      {/* Tapestry Pattern Background */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--wise-green)] via-[#7BC54B] to-[#5a9e3a]" />
        
        {/* Tapestry Pattern Overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0,0,0,0.05) 2px,
              rgba(0,0,0,0.05) 4px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(0,0,0,0.05) 2px,
              rgba(0,0,0,0.05) 4px
            )
          `,
          backgroundSize: '8px 8px',
        }} />

        {/* Geometric Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="wisePattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0,10 L5,0 L10,10 L5,20 Z" fill="none" stroke="white" strokeWidth="0.5" />
              <circle cx="10" cy="10" r="3" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wisePattern)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=750&fit=crop"
                alt="Person shopping with Wise"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--wise-green)] rounded-full flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <div className="text-sm text-[var(--gray-500)]">Payment complete</div>
                  <div className="font-bold text-[var(--wise-dark)]">$42.50</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[var(--wise-dark)]"
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">
              Wear the pattern.
              <br />
              <span className="opacity-70">Own the moment.</span>
            </h2>

            <p className="mt-6 text-lg opacity-80 leading-relaxed">
              The Wise tapestry pattern represents our global community — interconnected, 
              diverse, and moving money freely across borders.
            </p>

            {/* Pattern Swatches */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-8 flex gap-4"
            >
              {[
                { color: '#9FE870', name: 'Wise Green' },
                { color: '#163300', name: 'Wise Navy' },
                { color: '#FFE600', name: 'Accent Yellow' },
              ].map((swatch, i) => (
                <motion.div
                  key={swatch.name}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center"
                >
                  <div
                    className="w-16 h-16 rounded-xl shadow-lg border-2 border-white/50"
                    style={{ backgroundColor: swatch.color }}
                  />
                  <span className="text-xs mt-2 block opacity-70">{swatch.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-8 py-4 bg-[var(--wise-dark)] text-[var(--wise-light)] font-display font-bold text-lg rounded-full hover:bg-[var(--wise-darker)] transition-colors"
            >
              Explore brand assets
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
