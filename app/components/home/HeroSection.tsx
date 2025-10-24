"use client"

import { motion } from "framer-motion"
import { Button } from "../ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/background-img.jpg"
          alt="Digital transformation background"
          fill
          priority
          className="object-cover scale-105"
        />
        {/* Enhanced dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-linear-to-r from-slate-900/80 via-slate-900/70 to-slate-900/60" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <span className="inline-block text-sm font-semibold text-cyan-300 tracking-widest uppercase px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-cyan-300/20">
              Technology transformation partner
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            CRAFTING DIGITAL EXPERIENCES THAT
            <span className="block text-transparent bg-linear-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text mt-2">
              INSPIRE BUSINESS GROWTH
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {/* Professional pill buttons with enhanced styling */}
            <Button 
              variant="outline" 
              size="sm"
              className="rounded-full bg-white/8 hover:bg-white/15 text-white border-white/20 hover:border-cyan-300/50 transition-all duration-500 backdrop-blur-md hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              Innovate
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="rounded-full bg-white/8 hover:bg-white/15 text-white border-white/20 hover:border-blue-300/50 transition-all duration-500 backdrop-blur-md hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Accelerate
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="rounded-full bg-white/8 hover:bg-white/15 text-white border-white/20 hover:border-purple-300/50 transition-all duration-500 backdrop-blur-md hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20"
            >
              Dominate
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-100 mb-8 max-w-2xl leading-relaxed font-light"
          >
            From startups to enterprises, Qubion Tech partners with product teams to design, build and scale
            delightful digital experiences that deliver measurable business outcomes.
          </motion.p>
          </motion.div>

          {/* Right Side Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              {/* Floating Tech Icons/Elements */}
              <div className="relative w-96 h-96">
                {/* Central Circle */}
                <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-linear-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-md border border-white/10 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-linear-to-br from-cyan-300 to-blue-400 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute top-8 right-8 w-16 h-16 rounded-xl bg-linear-to-br from-purple-400/20 to-pink-400/20 backdrop-blur-md border border-white/10 flex items-center justify-center"
                >
                  <svg className="w-8 h-8 text-purple-300" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [0, 15, 0],
                    x: [0, 10, 0]
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute bottom-12 left-4 w-20 h-20 rounded-2xl bg-linear-to-br from-green-400/20 to-emerald-400/20 backdrop-blur-md border border-white/10 flex items-center justify-center"
                >
                  <svg className="w-10 h-10 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </motion.div>

                <motion.div
                  animate={{ 
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity, 
                    ease: "linear"
                  }}
                  className="absolute top-1/2 right-0 w-12 h-12 rounded-full bg-linear-to-br from-orange-400/20 to-red-400/20 backdrop-blur-md border border-white/10 flex items-center justify-center"
                >
                  <svg className="w-6 h-6 text-orange-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                </motion.div>

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(34, 211, 238, 0.3)" />
                      <stop offset="100%" stopColor="rgba(59, 130, 246, 0.3)" />
                    </linearGradient>
                  </defs>
                  <path d="M50 50 Q150 100 300 150" stroke="url(#lineGradient)" strokeWidth="2" fill="none" opacity="0.6" />
                  <path d="M300 50 Q200 150 100 300" stroke="url(#lineGradient)" strokeWidth="2" fill="none" opacity="0.4" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

     
       </section>
  )
}
