import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const jobs = [
  { title: "Senior Web Developer", type: "Full-Time", location: "Jinja", salary: "Competitive" },
  { title: "Network Engineer", type: "Full-Time", location: "Jinja", salary: "Negotiable" },
  { title: "UI/UX Designer", type: "Contract", location: "Remote", salary: "Per Project" },
  { title: "IT Sales Executive", type: "Commission", location: "Jinja", salary: "High Commission" },
];

export default function Careers() {
  return (
    <PageLayout>
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Join <span className="text-primary">Our Team</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Build your career at the fastest-growing IT company in Uganda.</p>
        </div>
      </section>

      <section className="py-24 max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">Open Positions</h2>
        <div className="space-y-6">
          {jobs.map((job) => (
            <Card key={job.title} className="border-none shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden">
              <CardContent className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Briefcase size={16} /> {job.type}</span>
                    <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock size={16} /> {job.salary}</span>
                  </div>
                </div>
                <Button className="bg-primary text-black font-bold rounded-xl h-12 px-8">Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-muted/50 p-12 rounded-[3rem] text-center">
          <h3 className="text-2xl font-bold mb-4">Internship & Industrial Training</h3>
          <p className="text-muted-foreground mb-8">We offer hands-on training for students and fresh graduates in Jinja.</p>
          <Button variant="outline" className="border-primary text-primary font-bold h-12 px-10 rounded-xl">Register for Internship</Button>
        </div>
      </section>
    </PageLayout>
  );
}
