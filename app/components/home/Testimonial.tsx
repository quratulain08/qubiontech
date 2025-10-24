"use client"

import { motion } from "framer-motion"
import { Card } from "../ui/card"
import { Star, Quote } from "lucide-react"

const testimonial = {
  id: 1,
  name: "Naseh Younus",
  company: "Meddeia",
  rating: 5,
  testimonial: "Excellent experience! The ISO 27001 consultancy and audit were handled with exceptional professionalism.",
  subtitle: "I'm fully satisfied with the service and the results.",
  additionalText: "Their expertise gave us confidence in our security and compliance.",
  avatar: "NY", // initials for avatar
  color: "from-red-500 to-orange-500"
}

// Additional testimonials for future use
// {
//   id: 2,
//   name: "Sarah Johnson",
//   company: "TechCorp Solutions",
//   rating: 5,
//   testimonial: "Outstanding mobile app development! The cross-platform solution exceeded our expectations with seamless performance.",
//   subtitle: "The team delivered exactly what we needed on time.",
//   additionalText: "Professional approach and excellent communication throughout the project.",
//   avatar: "SJ",
//   color: "from-blue-500 to-cyan-500"
// },
// {
//   id: 3,
//   name: "Ahmed Al-Rashid",
//   company: "SecureBank",
//   rating: 5,
//   testimonial: "Impressive quantum-safe security implementation. The future-proof encryption gives us peace of mind.",
//   subtitle: "Highly recommend their cybersecurity expertise.",
//   additionalText: "They helped us stay ahead of emerging security threats with cutting-edge solutions.",
//   avatar: "AR",
//   color: "from-purple-500 to-pink-500"
// },
// {
//   id: 4,
//   name: "Maria Rodriguez",
//   company: "GlobalTech",
//   rating: 5,
//   testimonial: "The ERP solution transformed our business operations. Streamlined processes and improved efficiency across all departments.",
//   subtitle: "Excellent support and training provided.",
//   additionalText: "The implementation was smooth and the results speak for themselves.",
//   avatar: "MR",
//   color: "from-emerald-500 to-teal-500"
// }

export function Testimonial() {
  const averageRating = 5.0
  const totalRatings = 2

  return (
    <section className="py-20 bg-linear-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-8">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 italic"
            >
              What Our Clients Say
            </motion.h2>
          </motion.div>

          {/* Main Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <Card className="bg-white border-0 shadow-xl rounded-3xl p-8 md:p-12 relative overflow-hidden hover:shadow-2xl transition-shadow duration-500">
              {/* Quote icons with animation */}
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute top-6 left-6"
              >
                <Quote className="w-16 h-16 text-slate-400 fill-current" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute bottom-6 right-6 rotate-180"
              >
                <Quote className="w-16 h-16 text-slate-400 fill-current" />
              </motion.div>

              <div className="relative z-10">
                {/* Testimonial Content */}
                <div className="text-center mb-8">
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-lg md:text-xl text-slate-700 leading-relaxed mb-4 italic font-medium"
                  >
                    &ldquo;{testimonial.testimonial}&rdquo;
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-base md:text-lg text-slate-600 leading-relaxed mb-2 italic"
                  >
                    {testimonial.subtitle}
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-sm md:text-base text-slate-500 leading-relaxed italic"
                  >
                    {testimonial.additionalText}
                  </motion.p>
                </div>

                {/* Client Info */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="flex flex-col items-center"
                >
                  {/* Avatar with hover animation */}
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`w-20 h-20 rounded-full bg-linear-to-r ${testimonial.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <span className="text-white font-bold text-xl">
                      {testimonial.avatar}
                    </span>
                  </motion.div>
                  
                  {/* Name and Company with staggered animation */}
                  <motion.h3 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="text-xl font-bold text-slate-900 mb-1"
                  >
                    {testimonial.name}
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className="text-blue-600 font-semibold mb-4"
                  >
                    {testimonial.company}
                  </motion.p>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Rating Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center mt-12 gap-4"
          >
            <span className="text-slate-700 font-semibold">Average Rating:</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 + i * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.2, rotate: 15 }}
                >
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </motion.div>
              ))}
            </div>
            <span className="text-slate-700 font-semibold">
              {averageRating} stars
            </span>
            <span className="text-slate-500 text-sm">
              (based on {totalRatings} ratings)
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
