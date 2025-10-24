"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { 
  Smartphone, 
  MessageSquareCode, 
  Shield, 
  Award, 
  Search,
  Lock
} from "lucide-react"

const services = [
  {
    title: "Mobile Application",
    description: "Cross-platform mobile solutions for iOS and Android with modern UI/UX design and seamless performance.",
    icon: Smartphone,
    category: "Development",
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    titleColor: "text-blue-700",
    hoverBubble: "bg-blue-500"
  },
  {
    title: "Secure Chat Solutions",
    description: "End-to-end encrypted messaging platforms with advanced security features and real-time communication.",
    icon: MessageSquareCode,
    category: "Communication",
    color: "from-emerald-500 to-emerald-600",
    bgColor: "from-emerald-50 to-emerald-100",
    titleColor: "text-emerald-700",
    hoverBubble: "bg-emerald-500"
  },
  {
    title: "Quantum Safe Solutions",
    description: "Future-proof cryptographic solutions designed to withstand quantum computing threats and attacks.",
    icon: Shield,
    category: "Security",
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100",
    titleColor: "text-purple-700",
    hoverBubble: "bg-purple-500"
  },
  {
    title: "Cyber Security",
    description: "Compliance, Risk Assessment, Data Protection, BCP & DR aligned with SAMA & NCA enhanced by Source Code Review.",
    icon: Lock,
    category: "Security",
    color: "from-rose-500 to-rose-600",
    bgColor: "from-emerald-50 to-emerald-100",
    titleColor: "text-rose-700",
    hoverBubble: "bg-rose-500"
  },
  {
    title: "ISO Consultancy",
    description: "qISO, qMobile, qQuantum and qWebService solutions with Classical to Quantum Cryptography integration.",
    icon: Award,
    category: "Development",
    color: "from-orange-500 to-orange-600",
    bgColor: "from-orange-50 to-orange-100",
    titleColor: "text-orange-700",
    hoverBubble: "bg-orange-500"
  },
  {
    title: "ISO Auditing",
    description: "vCISO, VAPT, and GRC Services to strengthen organizational defense, ensure compliance, and enhance proactive risk management.",
    icon: Search,
    category: "Auditing Services",
    color: "from-teal-500 to-teal-600",
    bgColor: "from-emerald-50 to-emerald-100",
    titleColor: "text-teal-700",
    hoverBubble: "bg-orange-500"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
}

export function OurServices() {
  return (
    <section className="py-20 bg-linear-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 md:px-8">
        {/* Enhanced Top Banner Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden shadow-lg"
        >
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-4 text-cyan-300"
            >
              Our Services
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 leading-tight text-white"
            >
              Empowering Your Digital Journey with Custom Solutions 
              <span className="block text-transparent bg-linear-to-r from-cyan-300 to-blue-400 bg-clip-text mt-2">
                Across Every Platform!
              </span>
            </motion.h2>
            
            {/* Enhanced Numbered Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-sm font-bold text-cyan-300">
                  01
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pt-2">
                  Custom-built solutions designed to meet your unique needs.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-sm font-bold text-blue-300">
                  02
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pt-2">
                  Delivering innovation that drives results across every platform.
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Enhanced background decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full -translate-y-24 translate-x-24 blur-xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full translate-y-16 -translate-x-16 blur-xl" />
        </motion.div>

        {/* Services Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Services
          </h3>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            const isWhiteCard = index % 2 === 0
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className={`h-[320px] border-0 shadow-md hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden relative ${
                  isWhiteCard 
                    ? 'bg-white group-hover:border-slate-200' 
                    : `bg-linear-to-br ${service.bgColor}`
                }`}>
                  <CardHeader className="pb-4 relative">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-sm relative overflow-hidden ${
                        isWhiteCard 
                          ? `bg-linear-to-br ${service.bgColor}` 
                          : 'bg-white/60 backdrop-blur-sm'
                      }`}>
                        <IconComponent className={`w-7 h-7 transition-all duration-300 relative z-10 ${
                          isWhiteCard ? service.titleColor : service.titleColor
                        }`} />
                        {/* Bubble effect */}
                        <div className={`absolute inset-0 ${service.hoverBubble} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-xl`} />
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
                        isWhiteCard 
                          ? 'text-slate-500 bg-slate-50 border-slate-200' 
                          : `${service.titleColor} bg-white/80 backdrop-blur-sm border-white/50`
                      }`}>
                        {service.category}
                      </span>
                    </div>
                    <CardTitle className={`text-xl font-bold group-hover:scale-105 transition-all duration-300 leading-tight ${
                      isWhiteCard ? service.titleColor : service.titleColor
                    }`}>
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 pb-6">
                    <p className={`leading-relaxed text-sm line-clamp-5 ${
                      isWhiteCard ? 'text-slate-600' : 'text-slate-700'
                    }`}>
                      {service.description}
                    </p>
                  </CardContent>
                  
                  {/* Enhanced hover indicator */}
                  <div className={`absolute bottom-0 left-0 w-full h-1.5 bg-linear-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                  
                  {/* Animated bubbles on hover */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                    <div className={`absolute -top-4 -right-4 w-8 h-8 ${service.hoverBubble} rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500 transform scale-0 group-hover:scale-100`} />
                    <div className={`absolute top-1/2 -left-2 w-6 h-6 ${service.hoverBubble} rounded-full opacity-0 group-hover:opacity-20 transition-all duration-700 delay-100 transform scale-0 group-hover:scale-100`} />
                    <div className={`absolute bottom-8 right-8 w-4 h-4 ${service.hoverBubble} rounded-full opacity-0 group-hover:opacity-25 transition-all duration-600 delay-200 transform scale-0 group-hover:scale-100`} />
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

      
      </div>
    </section>
  )
}
