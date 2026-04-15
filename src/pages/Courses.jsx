import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { Search, Filter, BookOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import CourseCard from '../components/CourseCard';

const Courses = () => {
  const { courses } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(courses.map(c => c.category))];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-6 py-20 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold">Accelerate Your <span className="text-primary">Learning</span></h1>
        <p className="text-slate-400">Our comprehensive curriculum is designed to give you the skills you need to succeed in the modern tech landscape.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between glass p-6 rounded-2xl relative z-10">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for courses..."
            className="w-full bg-dark-950/50 border border-white/5 focus:border-primary outline-none pl-12 pr-4 py-3 rounded-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <div className="col-span-full py-32 text-center space-y-4">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 opacity-20">
                <BookOpen className="w-10 h-10" />
             </div>
             <p className="text-slate-400 text-lg font-medium">No courses found matching your criteria.</p>
             <button
               onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}
               className="text-primary font-semibold hover:underline"
             >
               Clear all filters
             </button>
          </div>
        )}
      </div>

      {/* Info Notice */}
      <div className="bg-primary/5 border border-primary/20 p-8 rounded-3xl text-center">
         <p className="text-slate-300">
            Can't find what you're looking for? <Link to="/contact" className="text-primary font-bold hover:underline">Request a custom course</Link> or talk to our counselors.
         </p>
      </div>
    </div>
  );
};

export default Courses;
