import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import CourseCard from '../components/CourseCard';

const Home = () => {
  const { courses } = useData();
  const featuredCourses = courses.filter(c => c.featured);

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-primary/10 via-transparent to-transparent -z-10 blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase rounded-full border border-primary/20 mb-8">
              Future of Learning is Here
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
              Master Your Craft with <br />
              <span className="gradient-text">Industry Experts</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Equip yourself with the most in-demand skills in tech. Our immersive courses are designed to take you from beginner to professional.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/courses" className="btn-primary flex items-center group">
                Explore Courses
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-outline">
                Book a Free Consultation
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-12"
          >
            {[
              { label: 'Active Students', value: '5,000+' },
              { label: 'Expert Trainers', value: '50+' },
              { label: 'Course Tracks', value: '15+' },
              { label: 'Hire Rate', value: '94%' },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-3xl font-bold font-display">{stat.value}</div>
                <div className="text-slate-500 text-xs uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Featured Programs</h2>
            <p className="text-slate-400 max-w-md">Our most popular training paths curated by industry giants.</p>
          </div>
          <Link to="/courses" className="text-primary font-semibold flex items-center hover:underline">
            View All Courses <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* USP Section */}
      <section className="bg-dark-900/50 py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
             <h2 className="text-4xl font-bold">Why Choose EduFlow?</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">We don't just teach code; we build careers through a comprehensive ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Practical Curriculum",
                desc: "100% project-based learning. Build real-world applications that matter."
              },
              {
                icon: Users,
                title: "Live Mentorship",
                desc: "Direct access to industry professionals for 1-on-1 guidance."
              },
              {
                icon: ShieldCheck,
                title: "Job Guarantee",
                desc: "Placement assistance and interview prep with top-tier partners."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 glass-card rounded-3xl"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                   <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Students Say</h2>
          <div className="flex justify-center space-x-1">
             {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "James Wilson",
              role: "Full Stack Grad",
              content: "The support from the mentors was phenomenal. Within 3 months of graduation, I landed a job at a top startup.",
              avatar: "https://i.pravatar.cc/150?u=james"
            },
            {
              name: "Elena Rodriguez",
              role: "UX Design Student",
              content: "I've never seen such a well-structured course. The community aspect makes learning so much more engaging.",
              avatar: "https://i.pravatar.cc/150?u=elena"
            },
            {
              name: "Raj Patel",
              role: "Data Science Lead",
              content: "Coming from a non-tech background, I was worried. EduFlow broke everything down perfectly. Simply the best.",
              avatar: "https://i.pravatar.cc/150?u=raj"
            }
          ].map((testi, i) => (
            <motion.div
              key={i}
              className="p-8 glass rounded-3xl relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-slate-300 italic mb-8 leading-relaxed">"{testi.content}"</p>
              <div className="flex items-center space-x-4">
                <img src={testi.avatar} className="w-12 h-12 rounded-full ring-2 ring-primary/20" alt={testi.name} />
                <div>
                  <div className="font-bold text-sm">{testi.name}</div>
                  <div className="text-primary text-xs font-medium">{testi.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6">
        <div className="p-12 md:p-20 bg-primary/10 rounded-[2.5rem] border border-primary/20 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to transform your career?</h2>
            <p className="text-slate-300 max-w-xl mx-auto mb-10 text-lg">Join thousands of successful graduates and start your tech journey today with a personalized learning path.</p>
            <Link to="/contact" className="btn-primary py-4 px-10 text-lg">
              Get Started Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
