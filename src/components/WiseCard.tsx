'use client';

import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function WiseCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--wise-dark)] via-[var(--wise-navy)] to-[var(--wise-dark)]" />
      
      {/* Decorative Circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] border border-[var(--wise-green)]/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] border border-[var(--wise-green)]/10 rounded-full"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl text-[var(--wise-light)] leading-tight">
              Made to make going global,{' '}
              <span className="text-[var(--wise-green)]">feel like being a local</span>
            </h2>
            
            <p className="mt-6 text-lg text-[var(--wise-light)]/70">
              Spend abroad with your Wise card. Pay like a local, save money on every transaction.
            </p>

            {/* Features List */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-8 space-y-4"
            >
              {[
                'No foreign transaction fees',
                'Real exchange rate every time',
                'Accepted worldwide',
                'Instant notifications',
              ].map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-3 text-[var(--wise-light)]/80"
                >
                  <span className="w-6 h-6 rounded-full bg-[var(--wise-green)] flex items-center justify-center text-[var(--wise-dark)] text-sm">
                    ✓
                  </span>
                  {feature}
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-8 py-4 bg-[var(--wise-green)] text-[var(--wise-dark)] font-display font-bold text-lg rounded-full hover:bg-[var(--wise-green-dark)] transition-colors"
            >
              Get your card
            </motion.button>
          </motion.div>

          {/* 3D Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
            className="relative flex justify-center items-center"
          >
            <motion.div
              style={{ rotateX, rotateY }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative"
            >
              {/* Card */}
              <div className="relative w-[340px] h-[215px] rounded-2xl overflow-hidden shadow-2xl">
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--wise-green)] via-[var(--wise-green-dark)] to-[#5a9e3a]" />
                
                {/* Card Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 340 215">
                    <defs>
                      <pattern id="cardPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="20" cy="20" r="1.5" fill="white" />
                      </pattern>
                    </defs>
                    <rect width="340" height="215" fill="url(#cardPattern)" />
                  </svg>
                </div>

                {/* Card Content */}
                <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                  {/* Logo */}
                  <div className="flex justify-between items-start">
                    <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
                      <path
                        d="M5 5L10 15L15 8L20 15L25 5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text x="30" y="14" fill="white" fontSize="12" fontWeight="bold">wise</text>
                    </svg>
                    <div className="text-white/80 text-xs">DEBIT</div>
                  </div>

                  {/* Chip */}
                  <div className="w-12 h-9 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-md" />

                  {/* Card Details */}
                  <div>
                    <div className="text-white/90 tracking-[0.3em] font-mono text-lg">
                      •••• •••• •••• 4829
                    </div>
                    <div className="flex justify-between mt-2">
                      <div>
                        <div className="text-white/50 text-[10px] uppercase">Card Holder</div>
                        <div className="text-white text-sm">JOHN DOE</div>
                      </div>
                      <div>
                        <div className="text-white/50 text-[10px] uppercase">Expires</div>
                        <div className="text-white text-sm">12/28</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shine Effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
              </div>

              {/* Card Shadow */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[300px] h-[20px] bg-black/30 rounded-full blur-xl" />
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-16 h-16 bg-[var(--accent-yellow)] rounded-2xl flex items-center justify-center text-2xl shadow-lg"
            >
              💳
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute -bottom-4 -left-8 w-14 h-14 bg-[var(--accent-blue)] rounded-2xl flex items-center justify-center text-xl shadow-lg"
            >
              🌍
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
