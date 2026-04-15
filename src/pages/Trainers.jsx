import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import TrainerCard from '../components/TrainerCard';
import { Award, Star, Book } from 'lucide-react';

const Trainers = () => {
  const { trainers } = useData();

  return (
    <div className="container mx-auto px-6 py-20 space-y-32">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">Learn from the <span className="text-primary">Best</span></h1>
        <p className="text-slate-400">Our trainers are industry veterans who bring years of real-world experience into the classroom.</p>
        
        <div className="flex flex-wrap justify-center gap-8 pt-8">
           <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                 <Award className="w-5 h-5 text-primary" />
              </div>
              <span className="text-slate-300 font-medium text-sm text-left leading-tight">Expert Certification</span>
           </div>
           <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                 <Star className="w-5 h-5 text-primary" />
              </div>
              <span className="text-slate-300 font-medium text-sm text-left leading-tight">4.9/5 Rating</span>
           </div>
           <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                 <Book className="w-5 h-5 text-primary" />
              </div>
              <span className="text-slate-300 font-medium text-sm text-left leading-tight">Practical Approach</span>
           </div>
        </div>
      </div>

      {/* Trainers Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {trainers.map((trainer, i) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="bg-dark-900 overflow-hidden relative rounded-[3rem] p-12 md:p-24 text-center">
         <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -z-10"></div>
         <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
         >
           <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to Join our Team?</h2>
           <p className="text-slate-400 max-w-xl mx-auto mb-10">We are always looking for passionate experts who love to teach and inspire others.</p>
           <a href="mailto:careers@eduflow.edu" className="btn-outline border-primary/30 text-primary hover:bg-primary/10 inline-flex items-center px-10">
             Become a Mentor
           </a>
         </motion.div>
      </section>
    </div>
  );
};

export default Trainers;
