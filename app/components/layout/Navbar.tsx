'use client';
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, ChevronRight, Shield, FileCheck, Search, Users, Code, Lock } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "About Us", href: "/Contact" },
  { name: "Contact", href: "/contact" },
];

const servicesDropdown = [
  {
    name: "Cyber Security",
    href: "/services/cyber-security",
    icon: Shield,
    description: "Comprehensive cybersecurity solutions",
    subItems: [
      { name: "ISO 27001 Consultancy & Compliance", href: "/services/cyber-security/iso-27001" },
      { name: "ISO 9001 Consulting", href: "/services/cyber-security/iso-9001" },
      { name: "SAMA CRFR", href: "/services/cyber-security/sama-crfr" },
      { name: "SAMA CSF", href: "/services/cyber-security/sama-csf" },
      { name: "SAMA MVC", href: "/services/cyber-security/sama-mvc" },
      { name: "ISO/IEC 42001", href: "/services/cyber-security/iso-iec-42001" },
      { name: "NCA, ECC, CCC & CITC Consultancy", href: "/services/cyber-security/nca-ecc-ccc-citc" },
      { name: "Phishing Simulation", href: "/services/cyber-security/phishing-simulation" },
      { name: "Risk Assessment", href: "/services/cyber-security/risk-assessment" },
      { name: "Source Code Review", href: "/services/cyber-security/source-code-review" },
      { name: "VAPT Service", href: "/services/cyber-security/vapt-service" }
    ]
  },
  {
    name: "Compliance",
    href: "/services/compliance",
    icon: FileCheck,
    description: "Regulatory compliance services",
    subItems: [
      { name: "GRC Service", href: "/services/compliance/grc-service" },
      { name: "HIPAA COMPLIANCE", href: "/services/compliance/hipaa-compliance" },
      { name: "Data Protection Services", href: "/services/compliance/data-protection" }
    ]
  },
  {
    name: "Auditing Services",
    href: "/services/auditing",
    icon: Search,
    description: "Professional audit and assessment",
    subItems: [
      { name: "Vendor Assessment", href: "/services/auditing/vendor-assessment" },
      { name: "FDA Compliance", href: "/services/auditing/fda-compliance" },
      { name: "Vulnerability Assessment", href: "/services/auditing/vulnerability-assessment" }
    ]
  },
  {
    name: "Consultancy",
    href: "/services/consultancy",
    icon: Users,
    description: "Expert technology consulting",
    subItems: [
      { name: "vCISO", href: "/services/consultancy/vciso" }
    ]
  },
  {
    name: "Development",
    href: "/services/development",
    icon: Code,
    description: "Custom software development",
    subItems: [
      { name: "ISO", href: "/services/development/iso" },
      { name: "MobileService", href: "/services/development/mobile-service" },
      { name: "QuantumSafe", href: "/services/development/quantum-safe" },
      { name: "WebService", href: "/services/development/web-service" }
    ]
  },
  {
    name: "Security Management",
    href: "/services/security-management",
    icon: Lock,
    description: "Enterprise security management",
    subItems: [
      { name: "Incident Management", href: "/services/security-management/incident-management" }
    ]
  }
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [mobileExpandedService, setMobileExpandedService] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-2">
        
        {/*  Logo Image */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/QubionTech-logo.png"
            alt="QubionTech Logo"
            width={140}  // adjust based on your image
            height={40}
            priority
          />
        </Link>

        {/* Desktop Menu - Moved closer to center */}
        <div className="flex-1 flex justify-center">
          <ul className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <li key={link.href} className="relative">
                {link.hasDropdown ? (
                  <div 
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => {
                      setServicesOpen(false);
                      setHoveredService(null);
                    }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-300 ${
                        pathname.startsWith('/services')
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    
                    {/* Desktop Dropdown - Fixed hover behavior */}
                    {servicesOpen && (
                      <div 
                        className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50"
                      >
                        {servicesDropdown.map((service) => {
                          const IconComponent = service.icon;
                          return (
                            <div key={service.href} className="relative">
                              <div
                                className="group flex items-center px-3 py-2 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer mx-1 rounded-lg"
                                onMouseEnter={() => setHoveredService(service.name)}
                              >
                                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg mr-3 group-hover:from-blue-200 group-hover:to-indigo-200 transition-all duration-200 shadow-sm">
                                  <IconComponent className="w-4 h-4 text-blue-600 group-hover:text-blue-700" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <Link
                                      href={service.href}
                                      className="text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors duration-200"
                                    >
                                      {service.name}
                                    </Link>
                                    <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" />
                                  </div>
                                </div>
                              </div>
                              
                              {/* Enhanced Sub-dropdown with unique styling */}
                              {hoveredService === service.name && service.subItems && (
                                <div 
                                  className="absolute top-0 left-full ml-2 w-60 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-2xl border border-gray-200 py-3 z-50 backdrop-blur-sm"
                                  onMouseEnter={() => setHoveredService(service.name)}
                                  onMouseLeave={() => setHoveredService(null)}
                                  style={{
                                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                                  }}
                                >
                                  <div className="px-3 py-2 border-b border-gray-100 mb-2">
                                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                      {service.name} Services
                                    </h4>
                                  </div>
                                  {service.subItems.map((subItem) => (
                                    <Link
                                      key={subItem.href}
                                      href={subItem.href}
                                      className="group/sub flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 transition-all duration-200 mx-2 rounded-lg relative"
                                    >
                                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mr-3 opacity-60 group-hover/sub:opacity-100 transition-opacity duration-200"></div>
                                      <span className="flex-1">{subItem.name}</span>
                                      <div className="w-0 group-hover/sub:w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full transition-all duration-200 absolute right-1"></div>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className={`relative text-sm font-medium transition-colors duration-300 ${
                      pathname === link.href
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
          <ul className="flex flex-col py-4 px-6">
            {navLinks.map((link) => (
              <li key={link.href} className="mb-2">
                {link.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className={`flex items-center justify-between w-full text-left text-base font-medium py-2 ${
                        pathname.startsWith('/services')
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>
                    
                    {/* Mobile Services Dropdown */}
                    {mobileServicesOpen && (
                      <div className="mt-2 ml-4 space-y-2">
                        {servicesDropdown.map((service) => {
                          const IconComponent = service.icon;
                          return (
                            <div key={service.href}>
                              <div className="group flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                <Link
                                  href={service.href}
                                  onClick={() => {
                                    setMenuOpen(false);
                                    setMobileServicesOpen(false);
                                    setMobileExpandedService(null);
                                  }}
                                  className="flex items-center flex-1"
                                >
                                  <div className="flex items-center justify-center w-8 h-8 bg-blue-50 rounded-lg mr-3 group-hover:bg-blue-100 transition-colors">
                                    <IconComponent className="w-4 h-4 text-blue-600" />
                                  </div>
                                  <div className="flex-1">
                                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                                      {service.name}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-1">
                                      {service.description}
                                    </p>
                                  </div>
                                </Link>
                                {service.subItems && service.subItems.length > 0 && (
                                  <button
                                    onClick={() => {
                                      setMobileExpandedService(
                                        mobileExpandedService === service.name ? null : service.name
                                      );
                                    }}
                                    className="p-1 ml-2"
                                  >
                                    <ChevronDown 
                                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                                        mobileExpandedService === service.name ? 'rotate-180' : ''
                                      }`} 
                                    />
                                  </button>
                                )}
                              </div>
                              
                              {/* Mobile Sub-items */}
                              {mobileExpandedService === service.name && service.subItems && (
                                <div className="ml-6 mt-2 space-y-1">
                                  {service.subItems.map((subItem) => (
                                    <Link
                                      key={subItem.href}
                                      href={subItem.href}
                                      onClick={() => {
                                        setMenuOpen(false);
                                        setMobileServicesOpen(false);
                                        setMobileExpandedService(null);
                                      }}
                                      className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                                    >
                                      {subItem.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-base font-medium py-2 ${
                      pathname === link.href
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
