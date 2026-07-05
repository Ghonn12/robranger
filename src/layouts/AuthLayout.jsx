import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center relative p-6 overflow-hidden grid-bg">
      {/* Floating background decorative circles */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[10%] left-[15%] w-72 h-72 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[10%] right-[15%] w-80 h-80 rounded-full bg-purple-500/10 blur-[90px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[40%] right-[20%] w-60 h-60 rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none"
      />

      {/* Top Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 z-10"
      >
        <Link to="/" className="text-3xl font-extrabold flex items-center gap-2">
          <span className="text-white">Rob</span>
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Rangers</span>
        </Link>
      </motion.div>

      {/* Render children (Auth Forms) */}
      <div className="w-full max-w-md z-10">
        <Outlet />
      </div>
    </div>
  );
}
