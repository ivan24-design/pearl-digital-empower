import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, History, Users2, ShieldCheck, Zap } from 'lucide-react';

const coreValues = [
  { title: "Integrity", desc: "Honesty and transparency in everything we do.", icon: ShieldCheck },
  { title: "Innovation", desc: "Leading the way with cutting-edge technology.", icon: Zap },
  { title: "Excellence", desc: "Committed to delivering high-quality results.", icon: Award },
  { title: "Customer Centric", desc: "Your satisfaction is our primary priority.", icon: Heart },
];

export default function About() {
  return (
    <PageLayout>
      {/* Page Header */}
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            About <span className="text-primary">Us</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover the story behind Pearl Technologies Limited and our commitment to Uganda's digital growth.
          </p>
        </div>
        <div className="absolute inset-0 bg-primary opacity-5 skew-y-3 translate-y-20"></div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071823991-b9671f9d7f1f?q=80&w=2070&auto=format&fit=crop"
                alt="Our Story"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-3xl hidden md:block">
                <p className="text-black font-black text-4xl mb-1">10+</p>
                <p className="text-black font-bold text-sm uppercase">Years Experience</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in Jinja, Pearl Technologies Limited started with a simple vision: to make high-end technology accessible and affordable for every Ugandan. From a small team of passionate tech enthusiasts, we have grown into a leading ICT firm serving government bodies, educational institutions, and private enterprises.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                We believe that digital transformation is the key to unlocking Uganda's potential, and we are proud to be at the forefront of this revolution.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Our Mission</h4>
                    <p className="text-muted-foreground">To provide innovative, reliable, and affordable ICT solutions that empower our clients to achieve their goals.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Eye size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Our Vision</h4>
                    <p className="text-muted-foreground">To be the most trusted and influential digital transformation partner in East Africa.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Core Values</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">The principles that guide our every action and decision.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {coreValues.map((value, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                <value.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-gray-400">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Leadership</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Meet the visionaries behind Pearl Technologies Limited.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* CEO */}
          <div className="col-span-1 md:col-start-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative mb-8 inline-block">
                <div className="absolute inset-0 bg-primary rounded-3xl rotate-6 group-hover:rotate-12 transition-transform"></div>
                <img
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/f3ea3b07-ba7c-4380-af5f-817c8d640c21/1781641083467_ceo.png"
                  alt="Okalany Kenneth Ivan"
                  className="relative z-10 w-64 h-80 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">Okalany Kenneth Ivan</h3>
              <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">CEO & Founder</p>
              <p className="text-muted-foreground italic">"Innovation is not just about technology, it's about people and empowerment."</p>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
