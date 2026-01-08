'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function DisruptionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden">
      {/* Background with animated gradient */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, var(--wise-dark) 0%, var(--wise-darker) 50%, var(--wise-dark) 100%)',
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[var(--wise-green)]/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[var(--wise-green)]/10 rounded-full"
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute w-1 h-1 bg-[var(--wise-green)] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Main Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="font-display font-bold text-[clamp(2rem,8vw,6rem)] leading-[0.9] tracking-tight text-[var(--wise-light)]">
            A new system,
            <br />
            <span className="text-[var(--wise-green)] text-glow">made to disrupt</span>
            <br />
            an old one
          </h2>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 h-px w-64 mx-auto bg-gradient-to-r from-transparent via-[var(--wise-green)] to-transparent"
        />

        {/* Sub-statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-xl md:text-2xl text-[var(--wise-light)]/70 max-w-3xl mx-auto leading-relaxed"
        >
          Banks have been charging hidden fees for decades. We built something different —{' '}
          <span className="text-[var(--wise-green)]">transparent, fair, and for everyone</span>.
        </motion.p>

        {/* Visual Diagram - Old vs New */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {/* Old System */}
          <div className="relative p-8 rounded-3xl bg-[var(--gray-900)]/50 border border-[var(--gray-700)]">
            <div className="absolute -top-4 left-8 px-4 py-1 bg-[var(--gray-700)] rounded-full text-sm text-[var(--gray-400)]">
              Traditional Banks
            </div>
            <div className="mt-4 space-y-4">
              {[
                { label: 'Exchange rate markup', value: '3-5%' },
                { label: 'Transfer fee', value: '$25-50' },
                { label: 'Hidden charges', value: '???' },
                { label: 'Time to arrive', value: '3-5 days' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span className="text-[var(--gray-400)]">{item.label}</span>
                  <span className="text-[var(--accent-pink)] font-bold">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* New System - Wise */}
          <div className="relative p-8 rounded-3xl bg-[var(--wise-green)]/10 border border-[var(--wise-green)]/30">
            <div className="absolute -top-4 left-8 px-4 py-1 bg-[var(--wise-green)] rounded-full text-sm text-[var(--wise-dark)] font-bold">
              Wise
            </div>
            <div className="mt-4 space-y-4">
              {[
                { label: 'Exchange rate', value: 'Mid-market' },
                { label: 'Transfer fee', value: '0.5%' },
                { label: 'Hidden charges', value: 'None' },
                { label: 'Time to arrive', value: 'Seconds' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span className="text-[var(--wise-light)]/70">{item.label}</span>
                  <span className="text-[var(--wise-green)] font-bold">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
