import React from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const InquiryForm = ({ selectedCourse = "" }) => {
  const { addInquiry } = useData();
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      course: selectedCourse
    }
  });

  const onSubmit = (data) => {
    addInquiry(data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-12 text-center"
      >
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-slate-400">Your inquiry has been received. Our team will contact you shortly.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-primary font-semibold hover:underline"
        >
          Send another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Full Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className={`w-full bg-dark-950/50 border ${errors.name ? 'border-red-500' : 'border-white/10'} focus:border-primary outline-none px-4 py-3 rounded-xl transition-all`}
              placeholder="John Doe"
            />
            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email Address</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
              })}
              className={`w-full bg-dark-950/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} focus:border-primary outline-none px-4 py-3 rounded-xl transition-all`}
              placeholder="john@example.com"
            />
            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Phone Number</label>
            <input
              {...register("phone", { required: "Phone is required" })}
              className={`w-full bg-dark-950/50 border ${errors.phone ? 'border-red-500' : 'border-white/10'} focus:border-primary outline-none px-4 py-3 rounded-xl transition-all`}
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Course of Interest</label>
            <select
              {...register("course", { required: "Please select a course" })}
              className="w-full bg-dark-950/50 border border-white/10 focus:border-primary outline-none px-4 py-3 rounded-xl transition-all appearance-none"
            >
              <option value="">Select a course</option>
              <option value="Web Development">Web Development</option>
              <option value="Data Science">Data Science</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Cyber Security">Cyber Security</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Your Message</label>
          <textarea
            {...register("message", { required: "Message is required" })}
            rows="4"
            className={`w-full bg-dark-950/50 border ${errors.message ? 'border-red-500' : 'border-white/10'} focus:border-primary outline-none px-4 py-3 rounded-xl transition-all resize-none`}
            placeholder="Tell us about your background and goals..."
          ></textarea>
          {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
        </div>

        <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
          <span>Submit Inquiry</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
