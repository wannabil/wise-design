'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ConversionBadge() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative min-h-[80vh] flex items-center justify-center py-20 overflow-hidden bg-[var(--wise-cream)]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="diagLines" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M0,10 L10,0" stroke="var(--wise-green)" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagLines)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Conversion Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Badge */}
            <div className="relative">
              {/* From Currency */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.2, type: 'spring' }}
                className="relative bg-white rounded-3xl p-8 shadow-2xl border border-[var(--gray-200)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#012169] rounded-full flex items-center justify-center text-white text-xl">
                      🇬🇧
                    </div>
                    <div>
                      <div className="text-sm text-[var(--gray-500)]">From</div>
                      <div className="font-bold text-[var(--wise-dark)]">British Pounds</div>
                    </div>
                  </div>
                  <div className="font-display font-bold text-4xl text-[var(--wise-dark)]">
                    £100
                  </div>
                </div>

                {/* Arrow Animation */}
                <div className="relative h-16 flex items-center justify-center">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: '100%' } : {}}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="h-0.5 bg-gradient-to-r from-[var(--gray-300)] via-[var(--wise-green)] to-[var(--gray-300)]"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="absolute bg-[var(--wise-green)] text-[var(--wise-dark)] px-4 py-2 rounded-full font-bold text-sm shadow-lg"
                  >
                    0.5% fee
                  </motion.div>
                </div>

                {/* To Currency */}
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#006847] rounded-full flex items-center justify-center text-white text-xl">
                      🇲🇽
                    </div>
                    <div>
                      <div className="text-sm text-[var(--gray-500)]">To</div>
                      <div className="font-bold text-[var(--wise-dark)]">Mexican Pesos</div>
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                    className="font-display font-bold text-4xl text-[var(--wise-green-dark)]"
                  >
                    ₱2,156
                  </motion.div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-6 -right-6 w-24 h-24 border-2 border-dashed border-[var(--wise-green)]/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-dashed border-[var(--accent-orange)]/30 rounded-full"
              />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--wise-dark)] leading-tight">
              Pounds
              <br />
              <span className="text-[var(--wise-green-dark)]">to Pesos</span>
            </h2>

            <p className="mt-6 text-lg text-[var(--wise-dark)]/70 leading-relaxed">
              Send money internationally with the real exchange rate. No hidden fees, no surprises — just transparent pricing.
            </p>

            {/* Fancy Typography Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-8 font-display text-6xl md:text-8xl font-bold text-[var(--wise-dark)]/5 select-none"
              style={{
                backgroundImage: 'linear-gradient(135deg, var(--wise-green) 0%, var(--accent-yellow) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              éṄỸ
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8 flex gap-8"
            >
              <div>
                <div className="font-display font-bold text-3xl text-[var(--wise-dark)]">8x</div>
                <div className="text-sm text-[var(--wise-dark)]/60">Cheaper than banks</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-[var(--wise-dark)]">24h</div>
                <div className="text-sm text-[var(--wise-dark)]/60">Average delivery</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
