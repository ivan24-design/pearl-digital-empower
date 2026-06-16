import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion } from 'framer-motion';
import {
  Network, Monitor, Laptop, Camera, Cpu, Smartphone, Search, Palette, Megaphone,
  Globe, ShieldCheck, Wrench, Server, Router, Wifi, Code, ShoppingCart, GraduationCap,
  HardDrive, FileDigit, Settings, SmartphoneIcon, Layout, Mail, Lock, Phone
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const servicesData = [
  {
    category: "Networking Solutions",
    icon: Network,
    items: ["LAN Installation", "WAN Setup", "Wireless Networking", "Fiber Networking", "Network Troubleshooting", "Server Installation", "Switch Configuration", "Router Configuration", "Internet Sharing", "VPN Setup", "Mikrotik Configuration", "Network Security", "Structured Cabling", "Network Maintenance"]
  },
  {
    category: "Website Development",
    icon: Globe,
    items: ["Corporate Websites", "Church Websites", "School Websites", "Hospital Websites", "NGO Websites", "Hotel Websites", "E-commerce Websites", "Portfolio Websites", "Personal Websites", "Landing Pages", "Government Websites", "Real Estate Websites", "Tourism Websites"]
  },
  {
    category: "System Development",
    icon: Layout,
    items: ["School Management System", "Hospital Management System", "Church Management System", "SACCO Management", "POS System", "Payroll System", "Library System", "Attendance System", "HR Management", "Inventory Management", "Hotel Management", "Farm Management", "Online Voting", "Online Learning", "Student Portal", "Examination System"]
  },
  {
    category: "CCTV Camera Installation",
    icon: Camera,
    items: ["Indoor Cameras", "Outdoor Cameras", "Solar Cameras", "Wireless Cameras", "IP Cameras", "DVR Setup", "NVR Setup", "Remote Viewing", "Camera Maintenance", "Access Control", "Electric Fence", "Intercom Systems", "Biometric Installation"]
  },
  {
    category: "Computer Software Installation",
    icon: Code,
    items: ["Windows Installation", "Linux Installation", "MacOS Installation", "Microsoft Office", "Adobe Suite", "Antivirus Installation", "Accounting Software", "Programming IDEs", "Drivers Installation", "Data Migration", "Computer Formatting", "PC Optimization"]
  },
  {
    category: "Phone Services",
    icon: Smartphone,
    items: ["Android Password Removal", "iPhone Password Assistance", "Data Recovery", "File Recovery", "Photo Recovery", "Contacts Recovery", "Phone Flashing", "Software Update", "Phone Unlocking", "Factory Reset", "Virus Removal"]
  },
  {
    category: "IoT Solutions",
    icon: Cpu,
    items: ["Smart Homes", "Smart Offices", "Smart Agriculture", "Remote Monitoring", "GPS Tracking", "Home Automation", "Industrial IoT", "Sensor Networks", "Smart Energy", "Smart Irrigation"]
  },
  {
    category: "ICT Consultancy",
    icon: Search,
    items: ["Digital Transformation", "ICT Strategy", "Business Automation", "Cloud Migration", "Technology Advisory", "System Audits", "IT Procurement", "Project Management"]
  },
  {
    category: "Graphic Design",
    icon: Palette,
    items: ["Business Cards", "Flyers", "Posters", "Certificates", "Banners", "Calendars", "Logos", "Social Media Posters", "Book Covers", "Company Profiles"]
  },
  {
    category: "Digital Marketing",
    icon: Megaphone,
    items: ["Facebook Ads", "Google Ads", "SEO", "Email Marketing", "Social Media Management", "Content Creation", "Branding"]
  },
  {
    category: "Domain & Hosting",
    icon: Globe,
    items: ["Website Hosting", "Business Emails", "SSL Certificates", "Cloud Hosting", "Domain Registration"]
  },
  {
    category: "Maintenance",
    icon: Wrench,
    items: ["Computer Repair", "Laptop Repair", "Printer Repair", "Network Repair", "Software Repair", "Preventive Maintenance", "Annual Maintenance Contracts"]
  }
];

export default function Services() {
  return (
    <PageLayout>
      <section className="bg-black text-white py-24 relative">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Our <span className="text-primary">Services</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive IT solutions designed to drive digital transformation and empower organizations across Uganda.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <motion.div
                key={service.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                  <CardHeader className="bg-primary/5 p-8 border-b border-primary/10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary text-black rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <service.icon size={28} />
                      </div>
                      <CardTitle className="text-xl font-bold">{service.category}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <ul className="space-y-3">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-muted-foreground group/item">
                          <Badge variant="outline" className="mt-1 w-5 h-5 p-0 flex items-center justify-center rounded-full border-primary text-primary group-hover/item:bg-primary group-hover/item:text-black transition-colors">
                            <CheckCircleIcon />
                          </Badge>
                          <span className="group-hover/item:text-foreground transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black mb-6">Need a Custom Solution?</h2>
          <p className="text-xl font-bold mb-10 opacity-80">
            Our experts are ready to design a technology strategy that perfectly fits your unique requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-black text-white hover:bg-black/90 px-10 h-16 rounded-full font-bold text-lg">
              Get a Quote
            </Button>
            <Button size="lg" variant="outline" className="border-black text-black hover:bg-black hover:text-white px-10 h-16 rounded-full font-bold text-lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
