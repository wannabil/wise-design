'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const categories = [
  {
    id: 'flags',
    title: 'Flags',
    description: 'Country flag system for currency representation',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="4" y="8" width="40" height="32" rx="4" fill="currentColor" opacity="0.2" />
        <rect x="4" y="8" width="20" height="16" fill="currentColor" />
        <rect x="24" y="24" width="20" height="16" rx="0 0 4 0" fill="currentColor" opacity="0.6" />
      </svg>
    ),
    color: 'var(--wise-green)',
  },
  {
    id: 'components',
    title: 'Components',
    description: 'Building blocks for consistent UI',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="4" y="4" width="18" height="18" rx="4" fill="currentColor" />
        <rect x="26" y="4" width="18" height="18" rx="4" fill="currentColor" opacity="0.6" />
        <rect x="4" y="26" width="18" height="18" rx="4" fill="currentColor" opacity="0.6" />
        <rect x="26" y="26" width="18" height="18" rx="4" fill="currentColor" opacity="0.3" />
      </svg>
    ),
    color: 'var(--accent-blue)',
  },
  {
    id: 'tone',
    title: 'Tone of voice',
    description: 'How we speak to the world',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 14h32v4H8zM8 22h24v4H8zM8 30h28v4H8z" fill="currentColor" />
        <circle cx="40" cy="32" r="6" fill="currentColor" opacity="0.4" />
      </svg>
    ),
    color: 'var(--accent-pink)',
  },
  {
    id: 'typography',
    title: 'Typography',
    description: 'Type system and font usage',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <text x="6" y="38" fontSize="36" fontWeight="bold" fill="currentColor">Aa</text>
      </svg>
    ),
    color: 'var(--accent-yellow)',
  },
  {
    id: 'illustration',
    title: 'Illustration',
    description: 'Visual storytelling guidelines',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="16" cy="20" r="8" fill="currentColor" opacity="0.6" />
        <circle cx="32" cy="16" r="6" fill="currentColor" opacity="0.4" />
        <path d="M4 36 Q24 20 44 36" stroke="currentColor" strokeWidth="4" fill="none" />
      </svg>
    ),
    color: 'var(--accent-orange)',
  },
  {
    id: 'icons',
    title: 'Icons',
    description: 'Iconography and symbol library',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="14" cy="14" r="6" fill="currentColor" />
        <rect x="28" y="8" width="12" height="12" rx="2" fill="currentColor" opacity="0.6" />
        <polygon points="14,28 20,40 8,40" fill="currentColor" opacity="0.8" />
        <path d="M28 34 L34 28 L40 34 L34 40 Z" fill="currentColor" opacity="0.4" />
      </svg>
    ),
    color: 'var(--wise-green)',
  },
];

export default function NavigationGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} id="components" className="relative py-32 overflow-hidden bg-[var(--wise-dark)]">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16 px-6"
      >
        <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--wise-light)]">
          Dig into the details
        </h2>
        <p className="mt-4 text-lg text-[var(--wise-light)]/60 max-w-2xl mx-auto">
          Explore our design system foundations, components, and guidelines
        </p>
      </motion.div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.a
              key={category.id}
              href={`#${category.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-[var(--wise-darker)] rounded-3xl p-8 border border-[var(--wise-green)]/10 hover:border-[var(--wise-green)]/30 transition-all cursor-pointer overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${category.color}15, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="relative w-16 h-16 mb-6"
                style={{ color: category.color }}
              >
                {category.icon}
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="font-display font-bold text-2xl text-[var(--wise-light)] group-hover:text-[var(--wise-green)] transition-colors">
                  {category.title}
                </h3>
                <p className="mt-2 text-[var(--wise-light)]/50 group-hover:text-[var(--wise-light)]/70 transition-colors">
                  {category.description}
                </p>
              </div>

              {/* Arrow */}
              <motion.div
                initial={{ x: 0, opacity: 0 }}
                whileHover={{ x: 5, opacity: 1 }}
                className="absolute bottom-8 right-8"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-[var(--wise-green)]"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.div>

              {/* Corner Accent */}
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-10"
                style={{
                  background: `linear-gradient(135deg, ${category.color}, transparent)`,
                }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
