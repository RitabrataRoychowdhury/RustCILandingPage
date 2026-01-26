'use client'

import { CardContent } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect } from "react"
import { useRef } from "react"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import WaitlistForm from '@/components/waitlist-form'
import AnimatedCounter from '@/components/animated-counter'
import FuturisticBackground from '@/components/futuristic-background'
import RotatingGlobe from '@/components/rotating-globe'
import {
  ArrowRight,
  Zap,
  Wrench,
  AlertCircle,
  DollarSign,
  Brain,
  Shield,
  Cpu,
  GitBranch,
  TrendingUp,
  Lock,
  Radio,
  ChevronDown,
  Play,
  Check,
  Code,
  Clock,
  Database,
  Network,
  BarChart3,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Users
} from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { useScroll, useTransform } from 'framer-motion'





export default function RustCILandingPage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('valkyrie')
  const [openFaq, setOpenFaq] = useState(null)

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
  }

  return (
    <>
      <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <motion.header
        className="border-b border-cyan-400/20 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl">RustCI & Valkyrie</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#vision" className="text-slate-300 hover:text-cyan-400 transition-colors">
                Vision
              </a>
              <a href="#product" className="text-slate-300 hover:text-cyan-400 transition-colors">
                Product
              </a>
              <a href="#market" className="text-slate-300 hover:text-cyan-400 transition-colors">
                Market
              </a>
              <a href="#roadmap" className="text-slate-300 hover:text-cyan-400 transition-colors">
                Roadmap
              </a>
              <Button
                variant="outline"
                size="sm"
                className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 bg-transparent"
                onClick={() => setIsWaitlistOpen(true)}
              >
                Interested? Fill Form
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600"
              >
                Start Trial
              </Button>
            </nav>
          </div>
        </div>
      </motion.header>

      <section className="py-20 lg:py-32 relative overflow-hidden">
        <FuturisticBackground />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge variant="secondary" className="mb-6 bg-cyan-400/10 text-cyan-400 border-cyan-400/30">
                <Brain className="h-3 w-3 mr-1" />
                AI-Powered • HFT-Grade Performance • Production Ready
              </Badge>
            </motion.div>
            <motion.h1
              className="font-serif font-bold text-5xl sm:text-6xl lg:text-7xl mb-6 text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              CI/CD That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Thinks For Itself</span>
            </motion.h1>
            <motion.p
              className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto text-balance leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              RustCI combines HFT-grade performance with 10 AI agents that write Dockerfiles, generate Helm charts, optimize pipelines, heal failures, and integrate seamlessly into Jenkins or GitHub Actions.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="text-lg px-8 bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 relative overflow-hidden group"
                  onClick={() => setIsWaitlistOpen(true)}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 bg-transparent"
                >
                  View Documentation
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="vision" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">The CI/CD Problem Solved with AI</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Your team wastes 40% of time on CI/CD maintenance. Writing Dockerfiles, managing deployments, debugging failures at 3 AM. RustCI's AI agents handle it automatically.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif font-bold text-2xl mb-6 text-red-400">Current Reality</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">Build times measured in minutes, not microseconds</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">Network protocols with unnecessary data copying</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">No quality-of-service guarantees for critical workloads</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">Scaling bottlenecks in distributed systems</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <RotatingGlobe />
              <h4 className="font-serif font-bold text-xl mb-4">Global Reach</h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <AnimatedCounter end={500} suffix="M+" />
                  <div className="text-slate-400 text-sm">Developers Worldwide</div>
                </div>
                <div>
                  <AnimatedCounter end={85} suffix="%" />
                  <div className="text-slate-400 text-sm">Cloud Adoption Rate</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="product" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/10 to-slate-900" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">Dive Into the Architecture</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Experience a journey through RustCI & Valkyrie's revolutionary components
            </p>
          </motion.div>

          <div className="space-y-20">
            {/* RustCI Pipeline */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h3 className="font-serif font-bold text-3xl mb-6 text-cyan-400">RustCI Engine</h3>
                <p className="text-slate-300 mb-6 text-lg">
                  Imagine a CI/CD pipeline that thinks in microseconds. Our distributed build system orchestrates
                  parallel workers with sub-100μs precision.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-cyan-400 mr-3" />
                    <span className="text-slate-300">Microsecond job scheduling</span>
                  </div>
                  <div className="flex items-center">
                    <Database className="h-5 w-5 text-cyan-400 mr-3" />
                    <span className="text-slate-300">Intelligent hybrid caching</span>
                  </div>
                  <div className="flex items-center">
                    <Cpu className="h-5 w-5 text-cyan-400 mr-3" />
                    <span className="text-slate-300">Distributed worker coordination</span>
                  </div>
                </div>
              </div>
              <motion.div
                className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-cyan-400/20 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-500/10" />
                {/* Animated pipeline visualization */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-12 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"
                    style={{ left: `${10 + i * 15}%`, top: "40%" }}
                    animate={{ x: [0, 20, 0] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Number.POSITIVE_INFINITY }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Valkyrie Protocol */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-purple-400/20 overflow-hidden order-2 lg:order-1"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-400/10" />
                {/* Network nodes visualization */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-purple-400 rounded-full"
                    style={{
                      left: `${20 + (i % 3) * 25}%`,
                      top: `${20 + Math.floor(i / 3) * 25}%`,
                    }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, delay: i * 0.2, repeat: Number.POSITIVE_INFINITY }}
                  />
                ))}
              </motion.div>
              <div className="order-1 lg:order-2">
                <h3 className="font-serif font-bold text-3xl mb-6 text-purple-400">Valkyrie Protocol</h3>
                <p className="text-slate-300 mb-6 text-lg">
                  Step into the networking core where data flows without friction. Zero-copy messaging meets intelligent
                  traffic management.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Network className="h-5 w-5 text-purple-400 mr-3" />
                    <span className="text-slate-300">Zero-copy data transfer</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-purple-400 mr-3" />
                    <span className="text-slate-300">QoS-aware traffic management</span>
                  </div>
                  <div className="flex items-center">
                    <BarChart3 className="h-5 w-5 text-purple-400 mr-3" />
                    <span className="text-slate-300">Adaptive compression algorithms</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Performance Dashboard */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif font-bold text-3xl mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Real-Time Performance Metrics
              </h3>
              <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <AnimatedCounter end="<100" suffix="μs" />
                  <div className="text-slate-400">Job Scheduling</div>
                </div>
                <div className="text-center">
                  <AnimatedCounter end="0" suffix=" Copy" />
                  <div className="text-slate-400">Data Transfer</div>
                </div>
                <div className="text-center">
                  <AnimatedCounter end={99.99} suffix="%" />
                  <div className="text-slate-400">Uptime SLA</div>
                </div>
                <div className="text-center">
                  <AnimatedCounter end={1000} suffix="x" />
                  <div className="text-slate-400">Faster Builds</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Agents Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-slate-900 to-slate-900" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">10 AI Agents Working For You</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Intelligent agents that write code, generate configs, optimize performance, heal failures, and integrate seamlessly into your existing stack
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Analyzers */}
            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-cyan-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Brain className="h-6 w-6 text-cyan-400 mr-3" />
                <h3 className="font-bold text-lg text-cyan-400">Pipeline Analyzer</h3>
              </div>
              <p className="text-slate-300 text-sm">Detects bottlenecks, recommends parallelization, identifies optimization opportunities in real-time</p>
            </motion.div>

            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-purple-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-purple-400 mr-3" />
                <h3 className="font-bold text-lg text-purple-400">Failure Diagnostician</h3>
              </div>
              <p className="text-slate-300 text-sm">Root cause analysis, similar failure matching, intelligent recovery suggestions</p>
            </motion.div>

            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-green-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-green-400 mr-3" />
                <h3 className="font-bold text-lg text-green-400">Security Scanner</h3>
              </div>
              <p className="text-slate-300 text-sm">Vulnerability detection, compliance enforcement, automated security policy enforcement</p>
            </motion.div>

            {/* Generators */}
            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-yellow-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Code className="h-6 w-6 text-yellow-400 mr-3" />
                <h3 className="font-bold text-lg text-yellow-400">Dockerfile Writer</h3>
              </div>
              <p className="text-slate-300 text-sm">Multi-stage builds, language-optimized containers, security best practices automatically</p>
            </motion.div>

            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-blue-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Wrench className="h-6 w-6 text-blue-400 mr-3" />
                <h3 className="font-bold text-lg text-blue-400">Helm Generator</h3>
              </div>
              <p className="text-slate-300 text-sm">Complete Kubernetes manifests, values templates, YAML generation from your repo</p>
            </motion.div>

            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-pink-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <GitBranch className="h-6 w-6 text-pink-400 mr-3" />
                <h3 className="font-bold text-lg text-pink-400">CI Bootstrap Agent</h3>
              </div>
              <p className="text-slate-300 text-sm">Auto-generates GitHub Actions workflows from repository fingerprint</p>
            </motion.div>

            {/* Optimizers */}
            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-orange-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <TrendingUp className="h-6 w-6 text-orange-400 mr-3" />
                <h3 className="font-bold text-lg text-orange-400">Pipeline Optimizer</h3>
              </div>
              <p className="text-slate-300 text-sm">Parallelization strategies, dependency optimization, resource allocation tuning</p>
            </motion.div>

            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-cyan-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-cyan-400 mr-3" />
                <h3 className="font-bold text-lg text-cyan-400">Cache Optimizer</h3>
              </div>
              <p className="text-slate-300 text-sm">Smart layer caching, cache invalidation rules, dependency tracking</p>
            </motion.div>

            {/* Self-Healer */}
            <motion.div
              className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-red-400/30 lg:col-span-2 md:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Radio className="h-6 w-6 text-red-400 mr-3 animate-pulse" />
                <h3 className="font-bold text-lg text-red-400">"I'll Be Back" - Self-Healer Agent</h3>
              </div>
              <p className="text-slate-300 text-sm">Automatic failure recovery, intelligent retry strategies, circuit breaker management, resource rebalancing</p>
            </motion.div>
          </div>

          {/* Integration Highlights */}
          <motion.div
            className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg border border-cyan-400/20 p-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-serif font-bold text-2xl mb-6">Integrates Into Your Current Stack</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex flex-col items-center">
                <Github className="h-8 w-8 text-cyan-400 mb-2" />
                <span className="text-slate-300">GitHub Actions</span>
              </div>
              <div className="flex flex-col items-center">
                <Cpu className="h-8 w-8 text-purple-400 mb-2" />
                <span className="text-slate-300">Jenkins</span>
              </div>
              <div className="flex flex-col items-center">
                <Database className="h-8 w-8 text-blue-400 mb-2" />
                <span className="text-slate-300">Kubernetes</span>
              </div>
              <div className="flex flex-col items-center">
                <Network className="h-8 w-8 text-green-400 mb-2" />
                <span className="text-slate-300">Docker</span>
              </div>
              <div className="flex flex-col items-center">
                <Lock className="h-8 w-8 text-yellow-400 mb-2" />
                <span className="text-slate-300">Your Infrastructure</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="market" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">Massive Market Opportunity</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              The convergence of cloud computing, microservices, and real-time applications creates a $50B+ addressable
              market
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif font-bold text-2xl mb-8 text-cyan-400">Target Industries</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-cyan-400/20">
                  <div>
                    <div className="font-semibold text-white">Cloud Infrastructure</div>
                    <div className="text-slate-400 text-sm">Microservices, containers, serverless</div>
                  </div>
                  <div className="text-cyan-400 font-bold">$28B</div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-purple-400/20">
                  <div>
                    <div className="font-semibold text-white">Gaming & Entertainment</div>
                    <div className="text-slate-400 text-sm">Multiplayer, streaming, real-time</div>
                  </div>
                  <div className="text-purple-400 font-bold">$15B</div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-green-400/20">
                  <div>
                    <div className="font-semibold text-white">Financial Services</div>
                    <div className="text-slate-400 text-sm">HFT, algorithmic trading, fintech</div>
                  </div>
                  <div className="text-green-400 font-bold">$12B</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <RotatingGlobe />
              <h4 className="font-serif font-bold text-xl mb-4">Global Reach</h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <AnimatedCounter end={500} suffix="M+" />
                  <div className="text-slate-400 text-sm">Developers Worldwide</div>
                </div>
                <div>
                  <AnimatedCounter end={85} suffix="%" />
                  <div className="text-slate-400 text-sm">Cloud Adoption Rate</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">Development Roadmap</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">Our journey from concept to market leader</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400" />

            <div className="space-y-12">
              {[
                { quarter: "Q1 2024", title: "Core Engine Development", status: "completed", color: "cyan" },
                { quarter: "Q2 2024", title: "Valkyrie Protocol Alpha", status: "completed", color: "cyan" },
                { quarter: "Q3 2024", title: "Private Beta Testing", status: "current", color: "purple" },
                { quarter: "Q4 2024", title: "Public Beta Launch", status: "upcoming", color: "slate" },
                { quarter: "Q1 2025", title: "Enterprise Features", status: "upcoming", color: "slate" },
                { quarter: "Q2 2025", title: "Global Availability", status: "upcoming", color: "slate" },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <Card className={`border-${milestone.color}-400/20 bg-slate-900/50`}>
                      <CardContent className="p-6">
                        <div className={`text-${milestone.color}-400 font-semibold mb-2`}>{milestone.quarter}</div>
                        <h4 className="font-serif font-bold text-lg text-white mb-2">{milestone.title}</h4>
                        <Badge
                          variant={milestone.status === "completed" ? "default" : "secondary"}
                          className={
                            milestone.status === "completed"
                              ? "bg-green-500/20 text-green-400 border-green-400/30"
                              : milestone.status === "current"
                                ? "bg-purple-500/20 text-purple-400 border-purple-400/30"
                                : "bg-slate-500/20 text-slate-400 border-slate-400/30"
                          }
                        >
                          {milestone.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <motion.div
                    className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-2 border-${milestone.color}-400 bg-slate-900`}
                    animate={milestone.status === "current" ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-purple-500/10 to-cyan-400/10"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(128, 0, 255, 0.1), rgba(0, 255, 255, 0.1))",
              "linear-gradient(225deg, rgba(128, 0, 255, 0.1), rgba(0, 255, 255, 0.1), rgba(128, 0, 255, 0.1))",
              "linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(128, 0, 255, 0.1), rgba(0, 255, 255, 0.1))",
            ],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">Ready to Transform Your CI/CD?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Join engineering teams shipping faster with RustCI. Start your free trial today or express your interest in our waitlist.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="border-cyan-400/20 bg-slate-900/50 h-full">
                <CardContent className="p-8 text-center">
                  <TrendingUp className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                  <h3 className="font-serif font-bold text-2xl mb-4 text-cyan-400">For Investors</h3>
                  <p className="text-slate-300 mb-6">
                    Get in early on the next-generation infrastructure that will power tomorrow's applications. Limited
                    Series A opportunities available.
                  </p>
                  <ul className="text-left space-y-2 mb-6 text-sm">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-cyan-400 mr-2" />
                      <span className="text-slate-300">$50B+ addressable market</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-cyan-400 mr-2" />
                      <span className="text-slate-300">Proven technical team</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-cyan-400 mr-2" />
                      <span className="text-slate-300">Early customer validation</span>
                    </li>
                  </ul>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-cyan-400 to-cyan-600 hover:from-cyan-500 hover:to-cyan-700"
                      onClick={() => setIsWaitlistOpen(true)}
                    >
                      Interested? Fill the Form
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="border-purple-400/20 bg-slate-900/50 h-full">
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="font-serif font-bold text-2xl mb-4 text-purple-400">For Developers</h3>
                  <p className="text-slate-300 mb-6">
                    Let AI agents handle your CI/CD grunt work. Write Dockerfiles, Helm charts, and workflows automatically. Fix failures before you wake up.
                  </p>
                  <ul className="text-left space-y-2 mb-6 text-sm">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-purple-400 mr-2" />
                      <span className="text-slate-300">AI-generated Dockerfiles & Helm</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-purple-400 mr-2" />
                      <span className="text-slate-300">Self-healing pipelines</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-purple-400 mr-2" />
                      <span className="text-slate-300">40% less CI/CD maintenance</span>
                    </li>
                  </ul>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700"
                      onClick={() => setIsWaitlistOpen(true)}
                    >
                      Join the Waitlist
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.footer
        className="border-t border-cyan-400/20 bg-slate-900"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-6 w-6 rounded bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                  <Cpu className="h-4 w-4 text-white" />
                </div>
                <span className="font-serif font-bold text-white">RustCI & Valkyrie</span>
              </div>
              <p className="text-sm text-slate-400 mb-4">Building the future of distributed computing infrastructure</p>
              <div className="flex space-x-4">
                <motion.a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Github className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Twitter className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Linkedin className="h-5 w-5" />
                </motion.a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#vision" className="hover:text-cyan-400 transition-colors">
                    Vision
                  </a>
                </li>
                <li>
                  <a href="#product" className="hover:text-cyan-400 transition-colors">
                    Architecture
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-cyan-400 transition-colors">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Investors</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Pitch Deck
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Financial Projections
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Connect</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <a href="mailto:hello@rustci.dev" className="hover:text-cyan-400 transition-colors">
                    hello@rustci.dev
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Newsletter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Partnerships
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Press Kit
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
            © 2024 RustCI & Valkyrie. All rights reserved. • Building the future of distributed computing.
          </div>
        </div>
      </motion.footer>

      <WaitlistForm isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      </div>
    </>
  )
}
