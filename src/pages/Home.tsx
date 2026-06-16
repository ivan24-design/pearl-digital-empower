import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Hero } from '@/components/home/Hero';
import { CheckCircle2, Users, Briefcase, Settings, Trophy, Clock, Star, ShieldCheck, Network, Monitor, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const stats = [
  { label: 'Happy Clients', value: '500+', icon: Users },
  { label: 'Projects Completed', value: '300+', icon: Briefcase },
  { label: 'Professional Services', value: '15+', icon: Settings },
  { label: 'Customer Satisfaction', value: '100%', icon: Trophy },
  { label: 'Support', value: '24/7', icon: Clock },
];

const features = [
  "Professional Team",
  "Affordable Prices",
  "Genuine Products",
  "Fast Support",
  "Modern Technologies",
  "Customer Satisfaction",
  "24/7 Support",
  "Certified Experts",
];

export default function Home() {
  return (
    <PageLayout>
      <Hero />

      {/* Welcome Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-primary font-bold uppercase tracking-widest mb-4 text-sm">Welcome to Pearl Technologies</h4>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Who We Are</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Pearl Technologies Limited is a leading Information Technology company based in Jinja City, Uganda,
                specializing in digital transformation through innovative technology solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We provide professional ICT services to individuals, schools, churches, NGOs, SACCOs, companies, and government institutions.
                Our commitment is to deliver excellence and drive digital progress across the region.
              </p>
              <Button size="lg" className="bg-primary text-black font-bold">Learn More About Us</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-secondary p-8 md:p-12 rounded-3xl border border-border"
            >
              <h3 className="text-2xl font-bold mb-8 text-white">Why Choose Us</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="text-primary" size={18} />
                    </div>
                    <span className="text-white font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center text-black"
              >
                <stat.icon className="w-10 h-10 mx-auto mb-4 opacity-80" />
                <h3 className="text-4xl font-black mb-2">{stat.value}</h3>
                <p className="font-bold text-sm uppercase tracking-wide opacity-80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4 text-sm">Our Expertise</h4>
          <h2 className="text-4xl font-bold mb-4">Core ICT Solutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From networking to software development, we provide a full spectrum of IT services tailored to your needs.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Networking Solutions", desc: "LAN, WAN, Fiber, and Server installations with 24/7 maintenance.", icon: Network },
            { title: "Website Development", desc: "Corporate, E-commerce, and Landing pages built with modern stacks.", icon: Monitor },
            { title: "Security Systems", desc: "Professional CCTV, Access Control, and Biometric installations.", icon: ShieldCheck },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardContent className="pt-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                    <service.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <Button variant="link" className="text-primary font-bold group">
                    Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
