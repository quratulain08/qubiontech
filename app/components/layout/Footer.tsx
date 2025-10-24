"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { 
  MapPin, 
  Mail
} from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Company Logo & Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center md:items-start"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 mb-4 shadow-lg">
                <Image
                  src="/images/QubionTech-logo.png"
                  alt="QubionTech Logo"
                  width={150}
                  height={45}
                  className="h-10 w-auto"
                />
              </div>
              <h3 className="text-lg font-bold mb-1">QUBION</h3>
              <p className="text-slate-300 text-sm text-center md:text-left">
                Innovate, Learn, and Connect
              </p>
            </motion.div>

            {/* Address Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center md:text-left"
            >
              <h4 className="text-base font-semibold mb-3">Address</h4>
              <div className="flex items-start gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div className="text-slate-300 text-sm leading-relaxed">
                  <p>Street No. 10, Sector No. 2,</p>
                  <p>AECHS, Rawalpindi</p>
                  <p>Rawalpindi, Punjab Pakistan</p>
                </div>
              </div>
            </motion.div>

            {/* Help Center Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center md:text-left"
            >
              <h4 className="text-base font-semibold mb-3">Help Center</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2 justify-center md:justify-start">
                  <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-400 mb-1">E-mail</p>
                    <a 
                      href="mailto:info@qubiontech.com"
                      className="text-slate-300 text-sm hover:text-white transition-colors duration-300"
                    >
                      info@qubiontech.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-slate-700/50 py-4"
        >
          <div className="container mx-auto px-6 md:px-8">
            <div className="flex justify-center">
              <p className="text-slate-400 text-sm text-center">
                © {currentYear} Qubion | All Rights Reserved
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
