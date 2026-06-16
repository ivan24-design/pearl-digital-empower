import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { HelpCircle, FileText, Download, Ticket, ChevronRight, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const faqs = [
  { q: "How do I request a quote?", a: "You can click the 'Request Quote' button on our homepage or contact us via WhatsApp." },
  { q: "Do you offer remote support?", a: "Yes, we provide remote assistance via AnyDesk or TeamViewer for software issues." },
  { q: "Where is your office located?", a: "We are located in the heart of Jinja City, Uganda." },
  { q: "Can I register for courses online?", a: "Yes, visit our courses page and click 'Register Now' on your desired course." },
];

export default function Support() {
  return (
    <PageLayout>
      <section className="bg-primary text-black py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-black mb-6">Support Center</h1>
          <div className="max-w-2xl mx-auto relative mt-8">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 opacity-50" />
            <Input placeholder="How can we help you today?" className="h-16 pl-14 bg-white/50 border-none rounded-2xl text-lg placeholder:text-black/50" />
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            { title: "Knowledge Base", icon: FileText, desc: "Browse tutorials and guides." },
            { title: "FAQs", icon: HelpCircle, desc: "Quick answers to common questions." },
            { title: "Downloads", icon: Download, desc: "Get drivers and company profiles." },
            { title: "Submit Ticket", icon: Ticket, desc: "Our team will assist you shortly." },
          ].map(box => (
            <Card key={box.title} className="text-center p-8 hover:border-primary transition-colors rounded-[2rem]">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                <box.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{box.title}</h3>
              <p className="text-sm text-muted-foreground">{box.desc}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map(faq => (
                <div key={faq.q} className="p-6 bg-muted/30 rounded-2xl border border-transparent hover:border-primary/20 transition-all">
                  <h4 className="font-bold mb-2 flex justify-between items-center group cursor-pointer">
                    {faq.q} <ChevronRight className="text-primary group-hover:rotate-90 transition-transform" />
                  </h4>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <Card className="bg-black text-white p-12 rounded-[3rem] border-none">
            <h3 className="text-3xl font-bold mb-6">Need Instant Support?</h3>
            <p className="text-gray-400 mb-10 text-lg">Our technicians are available 24/7 to help you resolve any technical challenges.</p>
            <div className="space-y-4">
              <Button className="w-full h-14 bg-primary text-black font-black rounded-xl text-lg">Chat with Support</Button>
              <Button variant="outline" className="w-full h-14 border-white text-white hover:bg-white hover:text-black rounded-xl text-lg">WhatsApp Us</Button>
            </div>
          </Card>
        </div>
      </section>
    </PageLayout>
  );
}
