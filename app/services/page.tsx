'use client'

import React from 'react'
import Image from 'next/image'
import { Shield, Users, Code, FileCheck, Search, Lock, CheckCircle, ArrowRight, Zap, Network, Phone, Mail, Download } from 'lucide-react'

const ServicesPage = () => {
  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] bg-black overflow-hidden">
        {/* Animated Circuit Pattern Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none">
              <defs>
                <linearGradient id="circuit1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              
              {/* Circuit Lines */}
              <path d="M0 300 L200 300 L200 200 L400 200 L400 400 L600 400 L600 150 L800 150 L800 350 L1200 350" 
                    stroke="url(#circuit1)" strokeWidth="2" className="animate-pulse">
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0" dur="3s" repeatCount="indefinite" />
              </path>
              
              <path d="M0 150 L150 150 L150 450 L350 450 L350 100 L550 100 L550 500 L750 500 L750 250 L1200 250" 
                    stroke="url(#circuit1)" strokeWidth="2" className="animate-pulse" style={{animationDelay: '1s'}}>
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0" dur="3s" repeatCount="indefinite" />
              </path>
              
              {/* Circuit Nodes */}
              <circle cx="200" cy="200" r="4" fill="#3b82f6" className="animate-pulse" />
              <circle cx="400" cy="400" r="4" fill="#8b5cf6" className="animate-pulse" style={{animationDelay: '0.5s'}} />
              <circle cx="600" cy="150" r="4" fill="#06b6d4" className="animate-pulse" style={{animationDelay: '1s'}} />
              <circle cx="800" cy="350" r="4" fill="#10b981" className="animate-pulse" style={{animationDelay: '1.5s'}} />
            </svg>
          </div>
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
        
        {/* Matrix Rain Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 text-green-400/20 text-xs animate-pulse" style={{animationDelay: '0.2s'}}>01010101</div>
          <div className="absolute top-32 right-16 text-blue-400/20 text-xs animate-pulse" style={{animationDelay: '0.8s'}}>11001100</div>
          <div className="absolute bottom-40 left-1/4 text-purple-400/20 text-xs animate-pulse" style={{animationDelay: '1.4s'}}>10110010</div>
          <div className="absolute bottom-20 right-1/3 text-cyan-400/20 text-xs animate-pulse" style={{animationDelay: '2s'}}>01101001</div>
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-[70vh]">
          <div className="max-w-7xl mx-auto px-8 text-center">
            {/* Futuristic Title */}
            <div className="relative mb-8">
              <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-4 opacity-0 animate-[fadeInUp_1s_ease-out_forwards] tracking-tight">
                SERVICES
              </h1>
              
              {/* Animated Underline */}
              <div className="flex justify-center mb-6">
                <div className="relative w-48 h-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 animate-[slideInX_1.5s_ease-out_0.5s_forwards]"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 animate-[slideInX_1.5s_ease-out_0.8s_forwards]"></div>
                </div>
              </div>
            </div>

            {/* Tagline with Typewriter Effect */}
            <div className="relative mb-12">
              <p className="text-2xl md:text-3xl text-gray-300 font-light opacity-0 animate-[fadeInUp_1s_ease-out_0.7s_forwards]">
                <span className="text-cyan-400 font-semibold">Secure</span> • 
                <span className="text-blue-400 font-semibold"> Innovate</span> • 
                <span className="text-purple-400 font-semibold"> Protect</span>
              </p>
              <div className="text-lg text-gray-400 mt-4 opacity-0 animate-[fadeInUp_1s_ease-out_1s_forwards]">
                Next-generation cybersecurity for the digital age
              </div>
            </div>

            {/* Interactive Service Pills */}
            <div className="flex flex-wrap justify-center gap-4 mb-12 opacity-0 animate-[fadeInUp_1s_ease-out_1.2s_forwards]">
              <div className="group bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-6 py-3 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-2 text-cyan-400 group-hover:text-white">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm font-medium">Security</span>
                </div>
              </div>
              
              <div className="group bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-3 hover:border-emerald-400/60 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-2 text-emerald-400 group-hover:text-white">
                  <Lock className="w-4 h-4" />
                  <span className="text-sm font-medium">Defense</span>
                </div>
              </div>
              
              <div className="group bg-gradient-to-r from-purple-600/20 to-violet-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 hover:border-violet-400/60 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-2 text-violet-400 group-hover:text-white">
                  <Code className="w-4 h-4" />
                  <span className="text-sm font-medium">Development</span>
                </div>
              </div>
              
              <div className="group bg-gradient-to-r from-orange-600/20 to-red-600/20 backdrop-blur-sm border border-orange-500/30 rounded-full px-6 py-3 hover:border-red-400/60 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-2 text-orange-400 group-hover:text-white">
                  <FileCheck className="w-4 h-4" />
                  <span className="text-sm font-medium">Audit</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="opacity-0 animate-[fadeInUp_1s_ease-out_1.5s_forwards]">
              {/* <button className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25">
                <span className="relative z-10 flex items-center gap-3">
                  Explore Solutions
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                
               
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button> */}
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Services</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative">
              <div className="bg-slate-900 rounded-2xl p-8 text-white">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold mb-4">QUBIONTECH</h3>
                  <p className="text-blue-300 text-lg">COMPREHENSIVE CYBER DEFENSE & ASSURANCE</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border-2 border-blue-400 rounded-lg">
                    <Shield className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-xs">MANAGED SECURITY SERVICES</h4>
                    <div className="mt-2 space-y-1 text-xs text-gray-300">
                      <p>Virtual CISO</p>
                      <p>VAPT</p>
                      <p>GRC</p>
                    </div>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-green-400 rounded-lg">
                    <Lock className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-xs">CYBERSECURITY SERVICES</h4>
                    <div className="mt-2 space-y-1 text-xs text-gray-300">
                      <p>Compliance</p>
                      <p>Data Protection</p>
                      <p>Technology Consulting</p>
                    </div>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-purple-400 rounded-lg">
                    <Code className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-xs">DEVELOPMENT SERVICES</h4>
                    <div className="mt-2 space-y-1 text-xs text-gray-300">
                      <p>Mobile Apps</p>
                      <p>Web Services</p>
                      <p>Quantum Safe</p>
                    </div>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-orange-400 rounded-lg">
                    <FileCheck className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-xs">AUDIT SERVICES</h4>
                    <div className="mt-2 space-y-1 text-xs text-gray-300">
                      <p>SOC</p>
                      <p>PCI DSS</p>
                      <p>HITRUST</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Managed Security Services:</h4>
                  <p className="text-gray-600 text-sm">
                    Continuous, expert oversight, including <strong>Virtual CISO</strong>, 
                    <strong>VAPT</strong>, and <strong>GRC as a Service</strong>, to manage and maintain your long-term security posture.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Cybersecurity Services:</h4>
                  <p className="text-gray-600 text-sm">
                    Comprehensive, project-based assessments covering vulnerabilities, risk management, and vendor security, alongside essential support for BCP/DR planning, ISO 27001, ISO 9001, and ISO/IEC 42001 certification, phishing simulation, NCA compliance, and specialized SAMA and FDA regulatory adherence.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Development Services:</h4>
                  <p className="text-gray-600 text-sm">
                    Custom software development solutions including <strong>Mobile Applications</strong>, <strong>Web Services</strong>, <strong>ISO Compliant Systems</strong>, and <strong>Quantum-Safe Technologies</strong> built to the highest industry standards.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Audit Services:</h4>
                  <p className="text-gray-600 text-sm">
                    Formal regulatory assessments for industry standards, including <strong>PCI DSS</strong>, <strong>SOC</strong>, <strong>HIPAA</strong>, <strong>HITRUST</strong>, ensuring your certifications and compliance are validated by third-party experts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Managed Security Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-1">
                <div className="bg-white rounded-xl p-8 h-full">
                  <div className="bg-slate-900 rounded-xl p-6 mb-6">
                    <div className="text-white">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm bg-blue-500 px-3 py-1 rounded-full">SAMA CSF</span>
                        <span className="text-sm bg-green-500 px-3 py-1 rounded-full">FDA</span>
                      </div>
                      <p className="text-sm text-gray-300">Compliance frameworks and regulatory standards visualization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-light text-blue-200">01</span>
                <h2 className="text-3xl font-bold text-gray-900">Managed Security Services</h2>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Virtual CISO (vCISO):</strong> Part-time or on-demand Chief Information Security Officer expertise.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>VAPT as a Service:</strong> Ongoing Vulnerability Assessment and Penetration Testing.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>GRC as a Service:</strong> Managing Governance, Risk, and Compliance activities.
                  </div>
                </div>
              </div>
              
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cybersecurity Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-light text-green-200">02</span>
                <h2 className="text-3xl font-bold text-gray-900">Cybersecurity Services</h2>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Data Protection:</strong> Protecting sensitive information.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Vulnerability Assessment:</strong> Identifying weaknesses in systems.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Risk Assessment:</strong> Evaluating potential threats and their impact.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Incident Management:</strong> Procedures for handling and recovering from security breaches.
                  </div>
                </div>
              </div>
              
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center gap-2">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="order-1 lg:order-2 relative">
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-1">
                <div className="bg-white rounded-xl p-8 h-full">
                  <div className="bg-slate-900 rounded-xl p-6">
                    <div className="text-white text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Shield className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">DATA PROTECTION</h3>
                      <p className="text-sm text-gray-300">Comprehensive security framework implementation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Development Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-1">
                <div className="bg-white rounded-xl p-8 h-full">
                  <div className="bg-slate-900 rounded-xl p-6">
                    <div className="text-white">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-blue-500/20 rounded-lg p-3 text-center">
                          <Code className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                          <p className="text-xs">ISO</p>
                        </div>
                        <div className="bg-green-500/20 rounded-lg p-3 text-center">
                          <Shield className="w-6 h-6 text-green-400 mx-auto mb-2" />
                          <p className="text-xs">Mobile Service</p>
                        </div>
                        <div className="bg-purple-500/20 rounded-lg p-3 text-center">
                          <Lock className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                          <p className="text-xs">Quantum Safe</p>
                        </div>
                        <div className="bg-orange-500/20 rounded-lg p-3 text-center">
                          <FileCheck className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                          <p className="text-xs">Web Service</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 text-center">Comprehensive development solutions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-light text-purple-200">03</span>
                <h2 className="text-3xl font-bold text-gray-900">Development</h2>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>ISO:</strong> Global standards, assured quality.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Mobile Service:</strong> Anywhere, seamless connectivity.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Quantum Safe:</strong> Future-proof cryptographic security.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Web Service:</strong> Scalable, on-demand APIs.
                  </div>
                </div>
              </div>
              
              <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 flex items-center gap-2">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-light text-orange-200">04</span>
                <h2 className="text-3xl font-bold text-gray-900">Audit Services</h2>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>SOC Services:</strong> Service Organization Control audits (e.g., SOC 1, SOC 2).
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>PCI DSS Assessment:</strong> Audits for compliance with the Payment Card Industry Data Security Standard.
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <strong>Remote Onsite Certificate Audit:</strong> Audits performed to verify certifications, possibly a hybrid remote and physical verification.
                  </div>
                </div>
              </div>
              
              <button className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200 flex items-center gap-2">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="order-1 lg:order-2 relative">
              <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-1">
                <div className="bg-white rounded-xl p-8 h-full">
                  <div className="bg-slate-900 rounded-xl p-6">
                    <div className="text-white text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Search className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">VULNERABILITY ASSESSMENT</h3>
                      <p className="text-sm text-gray-300">Professional audit and compliance verification</p>
                      <div className="flex justify-center gap-2 mt-4">
                        <span className="text-xs bg-red-500/20 px-2 py-1 rounded">SOC</span>
                        <span className="text-xs bg-orange-500/20 px-2 py-1 rounded">PCI DSS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlock tomorrow&apos;s potential with QubionTech. Let&apos;s discuss how our expert services can accelerate your digital transformation journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Contact Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Call Us Directly</h3>
                  <p className="text-gray-600">Speak with our experts</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-blue-600 mb-4">+92 3425204038</p>
              <p className="text-gray-600">Monday - Friday, 9 AM - 6 PM PKT</p>
            </div>
            
            {/* Contact Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">Get detailed information</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-green-600 mb-4">info@qubiontech.com</p>
              <p className="text-gray-600">We&apos;ll respond within 24 hours</p>
            </div>
          </div>
          
          <div className="text-center">
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 flex items-center gap-3 hover:shadow-lg">
                Download Brochure
                <Download className="w-5 h-5" />
              </button>
            </div> */}
          </div>
        </div>
      </section>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
        
        @keyframes slideInX {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}

export default ServicesPage