import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion } from 'framer-motion';
import { Calendar, Tag, User, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const posts = [
  { id: 1, title: "The Future of AI in Uganda", date: "June 15, 2026", category: "Technology", author: "Kenneth Ivan", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "Top 10 Cyber Security Tips", date: "June 10, 2026", category: "Security", author: "IT Support", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Web Design Trends 2026", date: "June 05, 2026", category: "Design", author: "Creative Team", image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1000&auto=format&fit=crop" },
];

export default function Blog() {
  return (
    <PageLayout>
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our <span className="text-primary">Blog</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Latest insights, tutorials, and tech news from Jinja's tech hub.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.id} className="border-none shadow-xl rounded-[2rem] overflow-hidden group">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-8">
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                  <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-6 h-6 rounded-full bg-muted"></div>
                  <span className="text-sm text-muted-foreground">By {post.author}</span>
                </div>
                <Button variant="link" className="p-0 text-primary font-black group">
                  Read Article <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
