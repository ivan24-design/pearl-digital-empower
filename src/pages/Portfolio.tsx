import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const portfolioItems = [
  { id: 1, title: "Modern Hospital System", category: "Web Apps", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "Corporate Bank Network", category: "Networking", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Smart City CCTV Hub", category: "Security", image: "https://images.unsplash.com/photo-1557597774-9d2739f85a94?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, title: "E-Commerce Mobile App", category: "Web Apps", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, title: "School Management ERP", category: "Web Apps", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, title: "Solar Powered Smart Farm", category: "IoT", image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1000&auto=format&fit=crop" },
];

const categories = ["All", "Web Apps", "Networking", "Security", "IoT"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = portfolioItems.filter(item =>
    activeCategory === "All" || item.category === activeCategory
  );

  return (
    <PageLayout>
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Our <span className="text-primary">Success Stories</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Explore our portfolio of successfully delivered projects across various industries in Uganda.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className={activeCategory === cat ? "bg-primary text-black" : "border-white/20 text-white hover:bg-white/10"}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative rounded-[2rem] overflow-hidden bg-muted"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <Badge className="bg-primary text-black mb-4 w-fit">{item.category}</Badge>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <Button variant="outline" className="w-fit border-white text-white hover:bg-white hover:text-black gap-2">
                      View Project <ExternalLink size={16} />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black mb-6">Have a Project in Mind?</h2>
          <p className="text-xl font-bold mb-10 opacity-80">
            Let's build something amazing together. Our team is ready to transform your vision into reality.
          </p>
          <Button size="lg" className="bg-black text-white hover:bg-black/90 px-10 h-16 rounded-full font-bold text-lg">
            Start Your Project
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
