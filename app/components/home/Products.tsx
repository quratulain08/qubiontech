"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { 
  Building2, 
  Bot, 
  CreditCard, 
  Users, 
  Shield, 
  Lock,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { useState } from "react"

const products = [
  {
    id: 1,
    title: "Inventa ERP",
    subtitle: "Invent a better way to manage your business.",
    description: "Inventa gives you the tools to plan, operate, and grow — smarter. From sales to support, manage every touchpoint with clarity and control.",
    features: [
      "Simplify operations and unlock your team's full potential",
      "Automate the routine, so you can focus on what matters most", 
      "Built to scale with your vision, every step of the way"
    ],
    icon: Building2,
    gradient: "from-blue-50 to-blue-100",
    lightGradient: "from-blue-25 to-blue-50",
    iconColor: "text-blue-700"
  },
  {
    id: 2,
    title: "Qubot",
    subtitle: "Modern and snappy. Conversations that connect and convert.",
    description: "Qubot is the AI chatbot that boosts engagement and automates support. Deliver instant, intelligent responses 24/7 across your website or app.",
    features: [
      "Seamlessly integrate with your systems to personalize every interaction",
      "Cut response times, increase satisfaction, and scale effortlessly",
      "Your always-on assistant for smarter customer communication"
    ],
    icon: Bot,
    gradient: "from-emerald-50 to-emerald-100",
    lightGradient: "from-emerald-25 to-emerald-50",
    iconColor: "text-emerald-700"
  },
  {
    id: 3,
    title: "Cardlyzer",
    subtitle: "Analyze, extract, and organize your business contacts effortlessly.",
    description: "Snap a card, and Cardlyzer turns it into a smart, searchable contact in seconds. Powered by advanced OCR and AI for pinpoint accuracy.",
    features: [
      "Eliminate manual entry and keep your contact list always up to date",
      "Export, sync, and manage contacts across your favorite platforms",
      "Your pocket scanner for smarter networking"
    ],
    icon: CreditCard,
    gradient: "from-purple-50 to-purple-100",
    lightGradient: "from-purple-25 to-purple-50",
    iconColor: "text-purple-700"
  },
  {
    id: 4,
    title: "Qubirel CRM",
    subtitle: "A smart, streamlined CRM designed to strengthen client relationships and boost business efficiency.",
    description: "Manage contacts, track interactions, and grow your network — all from one powerful, intuitive platform.",
    features: [
      "Centralized contact management with intelligent insights",
      "Track interactions and automate follow-ups seamlessly",
      "Boost productivity with data-driven relationship building"
    ],
    icon: Users,
    gradient: "from-rose-50 to-rose-100",
    lightGradient: "from-rose-25 to-rose-50",
    iconColor: "text-rose-700"
  },
  {
    id: 5,
    title: "DeProdexcator",
    subtitle: "A powerful Android security suite built for obfuscation and in-depth code analysis of APKs.",
    description: "Unpack, analyze, and uncover hidden logic in Android apps with precision and ease.",
    features: [
      "Advanced decompilation and reverse engineering tools",
      "Comprehensive security analysis and vulnerability detection",
      "Professional-grade APK inspection and code review"
    ],
    icon: Shield,
    gradient: "from-orange-50 to-orange-100",
    lightGradient: "from-orange-25 to-orange-50",
    iconColor: "text-orange-700"
  },
  {
    id: 6,
    title: "Quantum Resistant",
    subtitle: "Quantum-resistant support integrated into any existing infrastructure service.",
    description: "Future-proof your security with encryption built for the post-quantum era.",
    features: [
      "Advanced quantum-resistant cryptographic algorithms",
      "Seamless integration with existing security infrastructure",
      "Future-proof protection against quantum computing threats"
    ],
    icon: Lock,
    gradient: "from-teal-50 to-teal-100",
    lightGradient: "from-teal-25 to-teal-50",
    iconColor: "text-teal-700"
  }
]

export function Products() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % products.length)
    setTimeout(() => setIsAnimating(false), 300)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
    setTimeout(() => setIsAnimating(false), 300)
  }

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return
    setIsAnimating(true)
    setCurrentIndex(index)
    setTimeout(() => setIsAnimating(false), 300)
  }

  // Get visible products (current + next 2)
  const getVisibleProducts = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % products.length
      visible.push({ ...products[index], displayIndex: i })
    }
    return visible
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6 md:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-semibold tracking-widest uppercase mb-4 text-blue-600"
          >
            Our Products
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Innovative Solutions for
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mt-2">
              Modern Businesses
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-slate-600 max-w-3xl mx-auto"
          >
            Discover our suite of cutting-edge products designed to streamline operations, enhance security, and drive digital transformation.
          </motion.p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors duration-200 disabled:opacity-50"
          >
            <ChevronLeft className="w-6 h-6 text-slate-600" />
          </button>
          
          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors duration-200 disabled:opacity-50"
          >
            <ChevronRight className="w-6 h-6 text-slate-600" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden px-16">
            <motion.div 
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100/3)}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {products.map((product, index) => {
                const IconComponent = product.icon
                const isActive = index === currentIndex
                const isVisible = index >= currentIndex && index < currentIndex + 3
                
                return (
                  <motion.div
                    key={product.id}
                    className="flex-shrink-0 w-1/3 px-3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isVisible ? 1 : 0.3,
                      scale: isActive ? 1 : 0.95,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className={`h-[420px] border-0 shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl overflow-hidden relative group ${
                      isActive 
                        ? `bg-gradient-to-br ${product.gradient}` 
                        : `bg-gradient-to-br ${product.lightGradient}`
                    }`}>
                      <CardHeader className="p-6 pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`p-3 rounded-xl transition-all duration-300 ${
                            isActive 
                              ? 'bg-white/60 backdrop-blur-sm' 
                              : `bg-white shadow-sm`
                          }`}>
                            <IconComponent className={`w-6 h-6 ${
                              isActive ? product.iconColor : product.iconColor
                            }`} />
                          </div>
                        </div>
                        <CardTitle className={`text-xl font-bold mb-2 leading-tight ${
                          isActive ? 'text-slate-900' : 'text-slate-900'
                        }`}>
                          {product.title}
                        </CardTitle>
                        <p className={`text-sm font-medium mb-3 ${
                          isActive ? 'text-slate-700' : 'text-slate-600'
                        }`}>
                          {product.subtitle}
                        </p>
                      </CardHeader>
                      <CardContent className="px-6 pb-6">
                        <p className={`text-sm leading-relaxed mb-4 ${
                          isActive ? 'text-slate-700' : 'text-slate-600'
                        }`}>
                          {product.description}
                        </p>
                        <div className="space-y-2">
                          {product.features.slice(0, 2).map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-start gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                                isActive ? 'bg-slate-600' : 'bg-slate-400'
                              }`} />
                              <p className={`text-xs leading-relaxed ${
                                isActive ? 'text-slate-600' : 'text-slate-500'
                              }`}>
                                {feature}
                              </p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                      
                      {/* Decorative elements for active card */}
                      {isActive && (
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
                        </div>
                      )}
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                disabled={isAnimating}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
