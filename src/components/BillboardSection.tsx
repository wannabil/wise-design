'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function BillboardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background with Tokyo-style gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />
      
      {/* Neon Grid Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(159, 232, 112, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(159, 232, 112, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Floating Kanji Characters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        className="absolute top-10 left-10 text-[200px] font-bold text-[var(--wise-green)] select-none"
      >
        円
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        transition={{ delay: 0.3 }}
        className="absolute bottom-10 right-10 text-[150px] font-bold text-[var(--accent-pink)] select-none"
      >
        送
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        {/* Billboard Container */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
          style={{ perspective: '1000px' }}
        >
          {/* Main Billboard */}
          <div className="relative bg-[var(--wise-green)] rounded-3xl p-12 md:p-16 overflow-hidden">
            {/* Noise texture */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }} />

            {/* Content */}
            <div className="relative z-10">
              {/* Japanese Characters */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-center"
              >
                <h2 className="font-display font-bold text-[clamp(4rem,12vw,10rem)] text-[var(--wise-dark)] leading-none tracking-tight">
                  簡単送金
                </h2>
                <p className="text-xl md:text-2xl text-[var(--wise-dark)]/70 mt-4 font-body">
                  Kantan Sōkin — Easy Transfer
                </p>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="w-4 h-4 rounded-full bg-[var(--wise-dark)]/20"
                  />
                ))}
              </div>

              {/* Corner Brackets */}
              <div className="absolute top-6 left-6 w-8 h-8 border-l-4 border-t-4 border-[var(--wise-dark)]/30" />
              <div className="absolute top-6 right-6 w-8 h-8 border-r-4 border-t-4 border-[var(--wise-dark)]/30" />
              <div className="absolute bottom-6 left-6 w-8 h-8 border-l-4 border-b-4 border-[var(--wise-dark)]/30" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-r-4 border-b-4 border-[var(--wise-dark)]/30" />
            </div>
          </div>

          {/* Billboard Stand Effect */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mx-auto w-8 h-20 bg-gradient-to-b from-[var(--gray-700)] to-[var(--gray-800)] origin-top"
          />

          {/* Ground Shadow */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 0.3, scaleX: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="mx-auto w-64 h-4 bg-black rounded-full blur-md"
          />
        </motion.div>

        {/* Context Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-[var(--wise-light)]/80 text-lg md:text-xl max-w-2xl mx-auto">
            From Tokyo to Toronto, our design speaks every language.
            <br />
            <span className="text-[var(--wise-green)]">Global reach, local feel.</span>
          </p>
        </motion.div>

        {/* Language Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {['日本語', 'English', 'Español', 'Português', 'Français', 'Deutsch'].map((lang, i) => (
            <motion.span
              key={lang}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.1 + i * 0.05 }}
              whileHover={{ scale: 1.1, backgroundColor: 'var(--wise-green)', color: 'var(--wise-dark)' }}
              className="px-4 py-2 bg-[var(--wise-darker)] text-[var(--wise-light)]/70 rounded-full text-sm border border-[var(--wise-green)]/20 cursor-pointer transition-colors"
            >
              {lang}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
