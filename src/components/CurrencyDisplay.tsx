'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export default function CurrencyDisplay() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayAmount, setDisplayAmount] = useState(0);
  const count = useMotionValue(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, 1000, {
        duration: 2,
        ease: 'easeOut',
        onUpdate: (latest) => setDisplayAmount(Math.round(latest)),
      });
      return controls.stop;
    }
  }, [isInView, count]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden bg-[var(--wise-dark)]">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--wise-green)]/5 via-transparent to-[var(--accent-blue)]/5" />
        <div className="pattern-dots opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        {/* Main Currency Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Card */}
          <div className="relative bg-gradient-to-br from-[var(--wise-darker)] to-[var(--wise-dark)] rounded-[2rem] p-8 md:p-12 border border-[var(--wise-green)]/20 overflow-hidden">
            {/* Animated Glow */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-[var(--wise-green)] rounded-full blur-[100px]"
            />

            <div className="relative z-10">
              {/* From Currency */}
              <div className="mb-8">
                <span className="text-[var(--wise-light)]/50 text-sm uppercase tracking-wider">You send</span>
                <div className="flex items-baseline gap-4 mt-2">
                  <motion.span
                    className="font-display font-bold text-6xl md:text-8xl text-[var(--wise-light)]"
                  >
                    €{displayAmount.toLocaleString()}
                  </motion.span>
                  <span className="text-2xl text-[var(--wise-light)]/50">EUR</span>
                </div>
              </div>

              {/* Conversion Arrow */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="relative h-px bg-gradient-to-r from-transparent via-[var(--wise-green)] to-transparent my-8"
              >
                <motion.div
                  animate={{ x: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4"
                >
                  <div className="w-full h-full bg-[var(--wise-green)] rounded-full shadow-[0_0_10px_var(--wise-green)]" />
                </motion.div>
              </motion.div>

              {/* To Currency */}
              <div>
                <span className="text-[var(--wise-light)]/50 text-sm uppercase tracking-wider">They receive</span>
                <div className="flex items-baseline gap-4 mt-2">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="font-display font-bold text-6xl md:text-8xl text-[var(--wise-green)]"
                  >
                    $1,089
                  </motion.span>
                  <span className="text-2xl text-[var(--wise-green)]/50">USD</span>
                </div>
              </div>

              {/* Exchange Rate Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-[var(--wise-green)]/10 rounded-full">
                  <span className="text-[var(--wise-green)] text-sm">●</span>
                  <span className="text-[var(--wise-light)]/70 text-sm">Mid-market rate</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[var(--wise-green)]/10 rounded-full">
                  <span className="text-[var(--wise-green)] text-sm">⚡</span>
                  <span className="text-[var(--wise-light)]/70 text-sm">Arrives in seconds</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Floating Currency Symbols */}
          {['$', '€', '£', '¥', '₹'].map((symbol, i) => (
            <motion.div
              key={symbol}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { 
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0],
                y: [0, -100, -200],
              } : {}}
              transition={{ 
                delay: 1.5 + i * 0.3,
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute text-4xl text-[var(--wise-green)]"
              style={{
                left: `${20 + i * 15}%`,
                bottom: '20%',
              }}
            >
              {symbol}
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: '📊',
              title: 'Real exchange rate',
              description: 'The one you see on Google, with no markups',
            },
            {
              icon: '💨',
              title: 'Fast transfers',
              description: 'Most transfers arrive in seconds',
            },
            {
              icon: '🔐',
              title: 'Bank-level security',
              description: 'Your money is safe with us',
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.4 + i * 0.1 }}
              whileHover={{ y: -8 }}
              className="text-center p-6 rounded-2xl bg-[var(--wise-darker)]/50 border border-[var(--wise-green)]/10"
            >
              <span className="text-4xl mb-4 block">{feature.icon}</span>
              <h3 className="font-display font-bold text-xl text-[var(--wise-light)] mb-2">
                {feature.title}
              </h3>
              <p className="text-[var(--wise-light)]/60 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
