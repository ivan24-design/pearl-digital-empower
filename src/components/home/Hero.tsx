import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Laptop, Network, Server, Wifi, Camera, Smartphone, Cpu, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const techIcons = [
  { Icon: Monitor, x: '10%', y: '20%', delay: 0 },
  { Icon: Laptop, x: '80%', y: '15%', delay: 0.5 },
  { Icon: Network, x: '15%', y: '70%', delay: 1 },
  { Icon: Server, x: '85%', y: '65%', delay: 1.5 },
  { Icon: Wifi, x: '50%', y: '10%', delay: 2 },
  { Icon: Camera, x: '70%', y: '80%', delay: 2.5 },
  { Icon: Smartphone, x: '25%', y: '85%', delay: 3 },
  { Icon: Cpu, x: '50%', y: '90%', delay: 3.5 },
];

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Animation/Image */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
          alt="Tech Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {techIcons.map(({ Icon, x, y, delay }, index) => (
          <motion.div
            key={index}
            className="absolute text-primary opacity-20 hidden md:block"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              y: [0, -20, 0],
              x: [0, 10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut"
            }}
            style={{ left: x, top: y }}
          >
            <Icon size={48} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center font-bold text-black text-4xl mx-auto shadow-[0_0_50px_rgba(255,193,7,0.5)]">
            P
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
        >
          PEARL <span className="text-primary">TECHNOLOGIES</span> LIMITED
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Empowering Uganda Digitally
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-black font-bold h-14 px-8 rounded-full">
            Get Started <ArrowRight className="ml-2" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-white text-white hover:bg-white hover:text-black">
            Request Quote
          </Button>
          <div className="flex gap-4 w-full md:w-auto justify-center mt-4 md:mt-0">
            <a href="https://wa.me/256741403372" className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded-full font-medium hover:bg-green-700 transition-colors">
              <MessageCircle size={20} /> WhatsApp
            </a>
            <a href="tel:+256741403372" className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors">
              <Phone size={20} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-1 h-10 rounded-full bg-gradient-to-b from-primary to-transparent"></div>
      </div>
    </section>
  );
};
