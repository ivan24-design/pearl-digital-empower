import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, Globe, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

export default function Contact() {
  return (
    <PageLayout>
      <section className="bg-black text-white py-24 relative">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Contact <span className="text-primary">Us</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We are here to help you with all your IT needs. Reach out to us through any of our channels.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-8 mb-12">
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Office Location</h4>
                    <p className="text-muted-foreground">Jinja City, Uganda</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Email Address</h4>
                    <p className="text-muted-foreground font-medium">ivanbrotherkenneth@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Phone & WhatsApp</h4>
                    <p className="text-muted-foreground font-medium">+256 741 403 372</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Business Hours</h4>
                    <p className="text-muted-foreground">Monday – Saturday: 8:00 AM – 6:00 PM</p>
                    <p className="text-muted-foreground">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-secondary rounded-[2rem] text-white">
                <h4 className="text-xl font-bold mb-6">Social Connect</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors"><Globe size={24} /></a>
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors"><Share2 size={24} /></a>
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors"><Globe size={24} /></a>
                  <a href="https://wa.me/256741403372" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-colors"><MessageCircle size={24} /></a>
                </div>
              </div>
            </div>

            <Card className="border-none shadow-2xl p-8 md:p-12 rounded-[3rem]">
              <CardContent className="p-0">
                <h3 className="text-3xl font-bold mb-8">Send a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Name</label>
                      <Input placeholder="John Doe" className="h-12 bg-muted/50 border-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                      <Input placeholder="john@example.com" className="h-12 bg-muted/50 border-none" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Phone</label>
                      <Input placeholder="+256..." className="h-12 bg-muted/50 border-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Subject</label>
                      <Input placeholder="Enquiry" className="h-12 bg-muted/50 border-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                    <Textarea placeholder="How can we help you?" className="min-h-[150px] bg-muted/50 border-none resize-none" />
                  </div>
                  <Button className="w-full h-14 bg-primary text-black font-black text-lg rounded-2xl gap-2 shadow-xl shadow-primary/20">
                    Send Message <Send size={20} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-muted">
         <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.02766327855!2d33.19323145!3d0.4285871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177e7b8f95c524b5%3A0xc47b97356c3a6496!2sJinja!5e0!3m2!1sen!2sug!4v1700000000000!5m2!1sen!2sug"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </PageLayout>
  );
}
