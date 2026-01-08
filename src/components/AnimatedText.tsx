'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedTextProps {
  topText: string;
  bottomText: string;
  accent?: 'green' | 'yellow' | 'blue' | 'pink';
}

const accentColors = {
  green: 'var(--wise-green)',
  yellow: 'var(--accent-yellow)',
  blue: 'var(--accent-blue)',
  pink: 'var(--accent-pink)',
};

export default function AnimatedText({ topText, bottomText, accent = 'green' }: AnimatedTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      rotateX: 90,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(ellipse at center, ${accentColors[accent]} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-2"
        >
          {/* Top Text */}
          <div className="overflow-hidden">
            <motion.h2 
              className="font-display font-bold text-[clamp(2.5rem,10vw,8rem)] leading-none tracking-tight text-[var(--wise-light)]"
            >
              {topText.split('').map((char, i) => (
                <motion.span
                  key={i}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ transformOrigin: 'bottom' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h2>
          </div>

          {/* Bottom Text with Accent Color */}
          <div className="overflow-hidden">
            <motion.h2 
              className="font-display font-bold text-[clamp(2.5rem,10vw,8rem)] leading-none tracking-tight"
              style={{ color: accentColors[accent] }}
            >
              {bottomText.split('').map((char, i) => (
                <motion.span
                  key={i}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ 
                    transformOrigin: 'bottom',
                    textShadow: `0 0 40px ${accentColors[accent]}50`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h2>
          </div>
        </motion.div>

        {/* Decorative Arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            className="text-[var(--wise-light)]/30"
          >
            <motion.path
              d="M30 10 L30 50 M15 35 L30 50 L45 35"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

// Currency Flow Diagram Component
export function CurrencyFlowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      <div className="absolute inset-0 pattern-grid opacity-30" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center font-display font-bold text-4xl md:text-6xl text-[var(--wise-light)] mb-16"
        >
          Money moves <span className="text-[var(--wise-green)]">everywhere</span>
        </motion.h2>

        {/* Currency Flow Diagram */}
        <div className="relative">
          {/* Central Hub */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, type: 'spring' }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[var(--wise-green)] rounded-full flex items-center justify-center glow-green z-20"
          >
            <span className="font-display font-bold text-2xl text-[var(--wise-dark)]">WISE</span>
          </motion.div>

          {/* Currency Nodes */}
          <div className="relative h-[400px]">
            {currencies.map((currency, index) => {
              const angle = (index * 360) / currencies.length - 90;
              const radius = 160;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={currency.code}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-[var(--wise-darker)] border border-[var(--wise-green)]/30 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-[var(--wise-green)] transition-colors"
                  >
                    <span className="text-2xl font-bold text-[var(--wise-green)]">{currency.symbol}</span>
                    <span className="text-xs text-[var(--wise-light)]/60">{currency.code}</span>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Animated Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
              {currencies.map((_, index) => {
                const angle = (index * 360) / currencies.length - 90;
                const radius = 130;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                const centerX = 0;
                const centerY = 0;

                return (
                  <motion.line
                    key={index}
                    x1="50%"
                    y1="50%"
                    x2={`calc(50% + ${x}px)`}
                    y2={`calc(50% + ${y}px)`}
                    stroke="var(--wise-green)"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={isInView ? { pathLength: 1, opacity: 0.4 } : {}}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-8 text-center"
        >
          {[
            { value: '70+', label: 'Countries' },
            { value: '50+', label: 'Currencies' },
            { value: '16M+', label: 'Customers' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="font-display font-bold text-4xl md:text-5xl text-[var(--wise-green)]">
                {stat.value}
              </div>
              <div className="text-[var(--wise-light)]/60 mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Multilingual Section
export function MultilingualSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const translations = [
    { text: 'Küld', language: 'Hungarian', flag: '🇭🇺' },
    { text: '送信', language: 'Japanese', flag: '🇯🇵' },
    { text: 'Enviar', language: 'Spanish', flag: '🇪🇸' },
    { text: 'Envoyer', language: 'French', flag: '🇫🇷' },
    { text: 'Senden', language: 'German', flag: '🇩🇪' },
    { text: 'Wyślij', language: 'Polish', flag: '🇵🇱' },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 bg-[var(--wise-cream)]">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center font-display font-bold text-4xl md:text-6xl text-[var(--wise-dark)] mb-8"
        >
          Made to make money clear for <span className="text-[var(--wise-green-dark)]">everyone</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-center text-[var(--wise-dark)]/60 text-lg max-w-2xl mx-auto mb-16"
        >
          Available in multiple languages, so everyone can send money with confidence.
        </motion.p>

        {/* Translation Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {translations.map((item, index) => (
            <motion.div
              key={item.language}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[var(--gray-200)] cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{item.flag}</span>
                <span className="text-sm text-[var(--wise-dark)]/40 uppercase tracking-wider">
                  {item.language.substring(0, 3)}
                </span>
              </div>
              <div className="font-display font-bold text-4xl md:text-5xl text-[var(--wise-dark)] group-hover:text-[var(--wise-green-dark)] transition-colors">
                {item.text}
              </div>
              <div className="mt-4 text-sm text-[var(--wise-dark)]/60">
                {item.language}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
