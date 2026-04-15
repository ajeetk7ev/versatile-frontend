import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import {
  Plus,
  Trash2,
  Edit2,
  Eye,
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  X,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const { courses, inquiries, addCourse, updateCourse, deleteCourse } = useData();
  const [activeTab, setActiveTab] = useState("courses");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    fees: "",
    category: "Web Development",
    description: "",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
  });

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData(course);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      deleteCourse(id);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCourse) {
      updateCourse(editingCourse.id, formData);
    } else {
      addCourse(formData);
    }
    setIsModalOpen(false);
    setEditingCourse(null);
    setFormData({
      title: "",
      duration: "",
      fees: "",
      category: "Web Development",
      description: "",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    });
  };

  return (
    <div className="container mx-auto px-6 py-12 mt-20">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <button
            onClick={() => setActiveTab("courses")}
            className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all ${activeTab === "courses" ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">Manage Courses</span>
          </button>
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all ${activeTab === "inquiries" ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-semibold">Student Inquiries</span>
            {inquiries.length > 0 && (
              <span className="ml-auto bg-white/20 px-2 py-0.5 rounded-full text-xs">{inquiries.length}</span>
            )}
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-grow glass rounded-3xl p-8 min-h-[600px]">
          {activeTab === "courses" ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Course Management</h2>
                <button
                  onClick={() => { setEditingCourse(null); setIsModalOpen(true); }}
                  className="btn-primary flex items-center space-x-2 py-2.5 px-4 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Course</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-white/10 text-slate-500 text-sm">
                    <tr>
                      <th className="pb-4 font-medium uppercase tracking-wider">Course</th>
                      <th className="pb-4 font-medium uppercase tracking-wider">Category</th>
                      <th className="pb-4 font-medium uppercase tracking-wider">Duration</th>
                      <th className="pb-4 font-medium uppercase tracking-wider">Fees</th>
                      <th className="pb-4 font-medium uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {courses.map((course) => (
                      <tr key={course.id} className="group hover:bg-white/[0.02]">
                        <td className="py-6 pr-4">
                          <div className="flex items-center space-x-4">
                            <img src={course.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                            <span className="font-bold">{course.title}</span>
                          </div>
                        </td>
                        <td className="py-6 text-slate-400 text-sm">{course.category}</td>
                        <td className="py-6 text-slate-400 text-sm">{course.duration}</td>
                        <td className="py-6 text-slate-400 text-sm font-medium">{course.fees}</td>
                        <td className="py-6 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button onClick={() => handleEdit(course)} className="p-2 hover:bg-primary/20 hover:text-primary rounded-lg transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(course.id)} className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold">Recent Inquiries</h2>
              <div className="space-y-4">
                {inquiries.length > 0 ? inquiries.map((inq) => (
                  <div key={inq.id} className="p-6 glass-card rounded-2xl border-l-4 border-primary">
                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                      <div>
                        <h4 className="font-bold text-lg">{inq.name}</h4>
                        <p className="text-sm text-slate-400">{inq.email} • {inq.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded-lg">
                          {inq.course}
                        </span>
                        <p className="text-[10px] text-slate-500 mt-2">{new Date(inq.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm bg-dark-950/50 p-4 rounded-xl leading-relaxed">
                      {inq.message}
                    </p>
                  </div>
                )) : (
                  <div className="py-20 text-center text-slate-500">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No inquiries found yet.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Course Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            ></motion.div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl glass-card rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-white/10 flex justify-between items-center">
                <h3 className="text-2xl font-bold">{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Course Title</label>
                    <input
                      required
                      className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Category</label>
                    <select
                      className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl appearance-none"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option>Web Development</option>
                      <option>Data Science</option>
                      <option>Design</option>
                      <option>Security</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Duration</label>
                    <input
                      required
                      placeholder="e.g. 6 Months"
                      className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Fees</label>
                    <input
                      required
                      placeholder="e.g. $1200"
                      className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl"
                      value={formData.fees}
                      onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Description</label>
                  <textarea
                    required
                    rows="3"
                    className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary h-14 text-lg">
                  {editingCourse ? 'Save Changes' : 'Create Course'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
