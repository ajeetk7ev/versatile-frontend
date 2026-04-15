import React from 'react';
import { Award, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const TrainerCard = ({ trainer }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 text-center group"
    >
      <div className="relative mb-6 inline-block">
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"></div>
        <img
          src={trainer.photo}
          alt={trainer.name}
          className="w-32 h-32 rounded-full object-cover relative border-2 border-white/10 group-hover:border-primary transition-colors mx-auto"
        />
      </div>

      <h3 className="text-xl font-bold mb-1">{trainer.name}</h3>
      <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-4">
        {trainer.expertise}
      </p>

      <div className="flex justify-center space-x-4 mb-6">
        <div className="flex items-center space-x-1 text-slate-400">
          <Briefcase className="w-4 h-4" />
          <span className="text-xs">{trainer.experience}</span>
        </div>
      </div>

      <p className="text-slate-400 text-sm leading-relaxed italic">
        "{trainer.bio}"
      </p>
    </motion.div>
  );
};

export default TrainerCard;
