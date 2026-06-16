import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion } from 'framer-motion';
import { Search, GraduationCap, Clock, Award, CheckCircle2, BookOpen, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const coursesData = [
  {
    level: "Beginner Level",
    courses: [
      { name: "Introduction to Computers", duration: "4 Weeks", topics: ["Hardware Basics", "File Management"] },
      { name: "Windows Basics", duration: "2 Weeks", topics: ["OS Navigation", "Settings"] },
      { name: "Internet & Email", duration: "2 Weeks", topics: ["Browsing", "Email Etiquette"] },
      { name: "Typing Skills", duration: "4 Weeks", topics: ["Speed", "Accuracy"] },
      { name: "Microsoft Word", duration: "4 Weeks", topics: ["Formatting", "Documents"] },
      { name: "Microsoft Excel", duration: "4 Weeks", topics: ["Spreadsheets", "Formulas"] },
      { name: "Microsoft PowerPoint", duration: "2 Weeks", topics: ["Presentations", "Slides"] },
      { name: "Microsoft Access", duration: "4 Weeks", topics: ["Databases", "Queries"] },
      { name: "Computer Maintenance Basics", duration: "4 Weeks", topics: ["Cleaning", "Updates"] },
      { name: "Printing & Scanning", duration: "1 Week", topics: ["Setup", "Operation"] }
    ]
  },
  {
    level: "Intermediate Level",
    courses: [
      { name: "Advanced Excel", duration: "6 Weeks", topics: ["VLOOKUP", "Pivot Tables"] },
      { name: "Database Management", duration: "8 Weeks", topics: ["SQL", "Relational DB"] },
      { name: "Networking Basics", duration: "6 Weeks", topics: ["Cabling", "IP Addressing"] },
      { name: "Graphic Design", duration: "8 Weeks", topics: ["Photoshop", "Illustrator"] },
      { name: "Web Design (HTML/CSS)", duration: "8 Weeks", topics: ["Layouts", "Styling"] },
      { name: "Bootstrap & UI Frameworks", duration: "4 Weeks", topics: ["Responsive Design"] },
      { name: "JavaScript Basics", duration: "6 Weeks", topics: ["Variables", "Functions"] },
      { name: "Digital Marketing", duration: "6 Weeks", topics: ["SEO", "Social Media"] },
      { name: "Cyber Security Basics", duration: "6 Weeks", topics: ["Safety", "Threats"] },
      { name: "Computer Repair", duration: "8 Weeks", topics: ["Hardware", "Software"] }
    ]
  },
  {
    level: "Advanced Level",
    courses: [
      { name: "Full Stack Development", duration: "16 Weeks", topics: ["React", "Node.js"] },
      { name: "Python for Data Science", duration: "12 Weeks", topics: ["Analysis", "Automation"] },
      { name: "Java Programming", duration: "12 Weeks", topics: ["OOP", "Structures"] },
      { name: "Laravel Framework", duration: "8 Weeks", topics: ["PHP", "MVC"] },
      { name: "Mobile App Development", duration: "16 Weeks", topics: ["Flutter", "React Native"] },
      { name: "AI & Machine Learning", duration: "16 Weeks", topics: ["Models", "Data"] },
      { name: "Cyber Security Professional", duration: "12 Weeks", topics: ["Ethical Hacking"] },
      { name: "Cloud Computing", duration: "12 Weeks", topics: ["AWS", "Azure"] },
      { name: "Networking (CCNA)", duration: "16 Weeks", topics: ["Routing", "Switching"] },
      { name: "Linux Administration", duration: "8 Weeks", topics: ["Terminal", "Servers"] }
    ]
  }
];

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = coursesData.map(category => ({
    ...category,
    courses: category.courses.filter(course =>
      course.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.courses.length > 0);

  return (
    <PageLayout>
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block p-3 bg-primary/20 rounded-2xl mb-6 text-primary"
          >
            <GraduationCap size={40} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Professional <span className="text-primary">ICT Training</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Master the skills of the future. From absolute beginners to advanced engineers, we have a course for you.
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search for courses..."
              className="h-14 pl-12 bg-white/10 border-white/20 text-white rounded-full text-lg focus:ring-primary focus:border-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          {filteredData.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-muted-foreground">No courses found matching your search.</h3>
            </div>
          ) : (
            filteredData.map((category, catIndex) => (
              <div key={category.level} className="mb-20 last:mb-0">
                <div className="flex items-center gap-4 mb-10">
                  <h2 className="text-3xl font-bold">{category.level}</h2>
                  <div className="flex-grow h-px bg-border"></div>
                  <Badge className="bg-primary text-black font-bold px-4 py-1">
                    {category.courses.length} Courses
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.courses.map((course, index) => (
                    <motion.div
                      key={course.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="h-full hover:shadow-2xl transition-all duration-300 border-border group overflow-hidden">
                        <div className="h-2 bg-primary"></div>
                        <CardHeader>
                          <div className="flex justify-between items-start mb-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                              {category.level.split(' ')[0]}
                            </Badge>
                            <div className="flex items-center gap-1 text-primary">
                              <Star size={14} fill="currentColor" />
                              <span className="text-sm font-bold">4.9</span>
                            </div>
                          </div>
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                            <div className="flex items-center gap-1">
                              <Clock size={16} />
                              <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen size={16} />
                              <span>Flexible Schedule</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Key Topics:</p>
                            <div className="flex flex-wrap gap-2">
                              {course.topics.map(topic => (
                                <span key={topic} className="text-xs bg-muted px-2 py-1 rounded-md">{topic}</span>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="pt-0">
                          <Button className="w-full bg-secondary hover:bg-black text-white group-hover:bg-primary group-hover:text-black transition-colors font-bold">
                            Register Now
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-black rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
              <p className="text-xl text-gray-400 mb-10">
                Enroll today and get a certification recognized by top industry leaders in Uganda and beyond.
              </p>
              <div className="flex flex-wrap gap-6">
                <Button size="lg" className="bg-primary text-black font-bold h-16 px-10 rounded-2xl">
                  Apply Online
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black h-16 px-10 rounded-2xl">
                  Download Prospectus
                </Button>
              </div>
            </div>
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 opacity-10 hidden lg:block">
              <GraduationCap size={400} />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
