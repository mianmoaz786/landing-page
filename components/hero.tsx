"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Zap, TrendingUp, Globe, Sparkles, BarChart3, Target, Shield } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Enhanced 3D Background */}
      <div className="absolute inset-0">
        {/* Floating 3D Orbs */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(236,72,153,0.2) 50%, transparent 100%)',
            filter: 'blur(40px)',
          }}
        />

        <motion.div
          animate={{
            y: [20, -30, 20],
            rotate: [360, 180, 0],
            scale: [1.1, 0.9, 1.1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(59,130,246,0.2) 50%, transparent 100%)',
            filter: 'blur(50px)',
          }}
        />

        <motion.div
          animate={{
            y: [-15, 25, -15],
            x: [-10, 10, -10],
            rotate: [0, 90, 180, 270, 360],
            scale: [0.9, 1.2, 0.9]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-emerald-500/25 to-teal-500/25 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.25) 0%, rgba(20,184,166,0.15) 50%, transparent 100%)',
            filter: 'blur(45px)',
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(168,85,247,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168,85,247,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur-sm"
              >
                <Zap className="w-4 h-4 mr-2 text-purple-400" />
                <span className="text-purple-300 text-sm font-medium">AI-Powered Link Analysis</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-5xl md:text-7xl font-black text-white leading-tight"
              >
                Dominate{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                  Search
                </span>
                <br />
                Rankings
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-xl text-slate-400 leading-relaxed max-w-lg"
              >
                Unleash the power of advanced link analysis, competitor intelligence, and AI-driven SEO insights to skyrocket your website's performance.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Input
                    placeholder="Enter your website URL..."
                    className="h-14 text-lg border-slate-700/50 text-white placeholder:text-slate-500 pr-12 backdrop-blur-sm focus:border-purple-500/50 transition-all duration-300"
                    style={{
                      background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)',
                      backdropFilter: 'blur(15px)',
                    }}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white font-semibold shadow-2xl shadow-purple-500/25">
                    Analyze Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </div>

              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Free Forever</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>Instant Results</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span>No Credit Card</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative z-10 space-y-6">
              {/* Main 3D Dashboard Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                whileHover={{
                  scale: 1.02,
                  rotateY: 5,
                  rotateX: 2,
                  z: 50
                }}
                className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-2xl"
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-white">AI Analytics</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 bg-green-400 rounded-full"
                    />
                    <span className="text-green-400 text-sm font-medium">Live</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      whileHover={{ scale: 1.05, z: 20 }}
                      className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-4 border border-purple-500/30 backdrop-blur-sm"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        >
                          <TrendingUp className="w-5 h-5 text-purple-400" />
                        </motion.div>
                        <span className="text-slate-300 text-sm">Backlinks</span>
                      </div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="text-2xl font-bold text-white"
                      >
                        47.2K
                      </motion.div>
                      <div className="text-green-400 text-xs font-semibold">+12.5%</div>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05, z: 20 }}
                      className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-4 border border-cyan-500/30 backdrop-blur-sm"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <motion.div
                          animate={{ rotate: [360, 0] }}
                          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                        >
                          <Globe className="w-5 h-5 text-cyan-400" />
                        </motion.div>
                        <span className="text-slate-300 text-sm">Domains</span>
                      </div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.7 }}
                        className="text-2xl font-bold text-white"
                      >
                        8.9K
                      </motion.div>
                      <div className="text-green-400 text-xs font-semibold">+8.2%</div>
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300 font-medium">Domain Authority</span>
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 2, type: "spring", stiffness: 200 }}
                        className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                      >
                        89
                      </motion.span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden backdrop-blur-sm">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "89%" }}
                        transition={{ delay: 2.2, duration: 2, ease: "easeOut" }}
                        className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 h-full rounded-full relative"
                        style={{
                          boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)',
                        }}
                      >
                        <motion.div
                          animate={{ x: [-10, 10, -10] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute right-0 top-0 w-3 h-full bg-gradient-to-r from-purple-300/50 to-pink-300/50 rounded-full"
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Mini Cards */}
              <div className="absolute -top-4 -right-4 space-y-3">
                <motion.div
                  initial={{ opacity: 0, x: 20, rotateY: -30 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ delay: 2.5, duration: 0.8 }}
                  whileHover={{ scale: 1.1, rotateY: 10, z: 30 }}
                  className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-xl rounded-2xl p-4 border border-emerald-500/30 w-32"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Shield className="w-6 h-6 text-emerald-400 mb-2" />
                  <div className="text-white font-bold text-sm">99.8%</div>
                  <div className="text-emerald-400 text-xs">Security</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20, rotateY: -30 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ delay: 2.7, duration: 0.8 }}
                  whileHover={{ scale: 1.1, rotateY: 10, z: 30 }}
                  className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-2xl p-4 border border-orange-500/30 w-32"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Target className="w-6 h-6 text-orange-400 mb-2" />
                  <div className="text-white font-bold text-sm">2.1s</div>
                  <div className="text-orange-400 text-xs">Speed</div>
                </motion.div>
              </div>
            </div>

            {/* Enhanced Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-3xl blur-3xl transform scale-110 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl transform scale-105 opacity-50"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
