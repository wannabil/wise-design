'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop',
    alt: 'Woman smiling holding a map',
    caption: 'Sarah from London',
    rotation: -3,
  },
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=800&fit=crop',
    alt: 'Three friends smiling',
    caption: 'Team adventure',
    rotation: 2,
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=800&fit=crop',
    alt: 'Young woman portrait',
    caption: 'Maria from Brazil',
    rotation: -2,
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
    alt: 'Man smiling',
    caption: 'Kenji from Tokyo',
    rotation: 4,
  },
];

export default function PhotoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--wise-dark)] via-[var(--wise-darker)] to-[var(--wise-dark)]" />
      
      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        className="absolute top-20 left-10 w-64 h-64 border border-[var(--wise-green)] rounded-full"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        transition={{ delay: 0.2 }}
        className="absolute bottom-20 right-10 w-48 h-48 border border-[var(--wise-green)] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="font-display font-bold text-4xl md:text-6xl text-[var(--wise-light)]">
            Made for people doing money{' '}
            <span className="text-[var(--wise-green)]">differently</span>
          </h2>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                rotate: photo.rotation,
              } : {}}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0,
                zIndex: 10,
              }}
              className="relative group cursor-pointer"
            >
              {/* Photo Card */}
              <div className="relative bg-white p-3 rounded-lg shadow-2xl">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-[var(--wise-green)]/0 group-hover:bg-[var(--wise-green)]/20 transition-colors duration-300" />
                </div>
                
                {/* Caption */}
                <motion.div 
                  className="mt-3 text-center"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <span className="text-sm text-[var(--gray-600)] font-body">
                    {photo.caption}
                  </span>
                </motion.div>

                {/* Decorative Tape Effect */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-[var(--accent-yellow)]/80 rotate-1" />
              </div>

              {/* Shadow */}
              <div className="absolute inset-0 -z-10 translate-y-2 translate-x-2 bg-black/20 rounded-lg blur-md" />
            </motion.div>
          ))}
        </div>

        {/* Additional Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-8 text-center"
        >
          {['🌍 170+ Countries', '💳 Instant Transfers', '🔒 Bank-level Security'].map((item, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-[var(--wise-darker)] rounded-full text-[var(--wise-light)]/80 border border-[var(--wise-green)]/20"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
