"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-surface to-background">
      {/* Modern gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.08),transparent_70%)]"></div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,107,53,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,107,53,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
          FixMyTVNow
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "8rem" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          حلول متكاملة لجميع احتياجاتك في عالم التلفزيون والأقمار الصناعية
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-4 justify-center flex-wrap">
          <a
            href="#services"
            className="px-10 py-4 gradient-primary hover:opacity-90 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transform hover:scale-105">
            استكشف الخدمات
          </a>
          <a
            href="/contact"
            className="px-10 py-4 bg-surface border-2 border-accent text-accent rounded-lg font-semibold text-lg transition-all hover:gradient-primary hover:text-white shadow-md hover:shadow-lg transform hover:scale-105">
            تواصل معنا
          </a>
        </motion.div>
      </div>
    </section>
  );
}
