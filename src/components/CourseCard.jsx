import React from 'react';
import { Clock, DollarSign, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg backdrop-blur-md">
            {course.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-slate-300">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-xs">{course.duration}</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-300">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="text-xs">{course.fees}</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
          <Link
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            className="text-white text-sm font-semibold flex items-center group/btn"
          >
            Enroll Now
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Link>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowRight className="w-4 h-4 text-primary" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
