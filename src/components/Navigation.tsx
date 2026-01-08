'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const navLinks = [
  { name: 'Design at Wise', href: '#design' },
  { name: 'Foundations', href: '#foundations' },
  { name: 'Components', href: '#components' },
  { name: 'Patterns', href: '#patterns' },
  { name: 'Resources', href: '#resources' },
];

export default function Navigation() {
  const [activeTab, setActiveTab] = useState<'Product' | 'Editorial'>('Product');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--wise-dark)]/90 backdrop-blur-md border-b border-[var(--wise-green)]/10"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="16" cy="16" r="16" fill="var(--wise-green)" />
            <path
              d="M8 12L12 20L16 14L20 20L24 12"
              stroke="var(--wise-dark)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display font-bold text-xl text-[var(--wise-light)]">
            Wise
          </span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {/* Tab Switcher */}
          <div className="flex bg-[var(--wise-darker)] rounded-full p-1">
            {(['Product', 'Editorial'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                  activeTab === tab
                    ? 'text-[var(--wise-dark)]'
                    : 'text-[var(--wise-light)]/70 hover:text-[var(--wise-light)]'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[var(--wise-green)] rounded-full"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-sm text-[var(--wise-light)]/80 hover:text-[var(--wise-green)] transition-colors animated-underline"
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full bg-[var(--wise-darker)] hover:bg-[var(--wise-green)]/20 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[var(--wise-light)]"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-[var(--wise-darker)]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-[var(--wise-light)]"
          >
            {isMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[var(--wise-darker)] border-t border-[var(--wise-green)]/10"
          >
            <div className="px-6 py-4 space-y-4">
              {/* Mobile Tab Switcher */}
              <div className="flex bg-[var(--wise-dark)] rounded-full p-1">
                {(['Product', 'Editorial'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                      activeTab === tab
                        ? 'bg-[var(--wise-green)] text-[var(--wise-dark)]'
                        : 'text-[var(--wise-light)]/70'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Mobile Nav Links */}
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 text-[var(--wise-light)]/80 hover:text-[var(--wise-green)] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
