import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import InquiryForm from '../components/InquiryForm';

const Contact = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const preSelectedCourse = queryParams.get('course') || "";

  return (
    <div className="container mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">Get in <span className="text-primary">Touch</span></h1>
            <p className="text-slate-400 text-lg">Have questions about our programs? Our friendly team is here to help you choose the right path for your career.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 glass-card rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-white">Email Us</h4>
                <p className="text-sm text-slate-400">hello@eduflow.edu</p>
              </div>
            </div>

            <div className="p-6 glass-card rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-white">Call Us</h4>
                <p className="text-sm text-slate-400">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="p-6 glass-card rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-white">Our Office</h4>
                <p className="text-sm text-slate-400">Silicon Valley, CA</p>
              </div>
            </div>

            <div className="p-6 glass-card rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-white">Working Hours</h4>
                <p className="text-sm text-slate-400">Mon-Fri: 9am - 6pm</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative rounded-3xl overflow-hidden h-80 border border-white/5 grayscale saturate-50 brightness-75 hover:grayscale-0 transition-all duration-700">
             <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101408.21773176634!2d-122.14920215!3d37.4219999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb9fe5f285e3d%3A0x8b37ad031855e963!2sSilicon%20Valley%2C%20CA!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
               className="w-full h-full border-0"
               allowFullScreen=""
               loading="lazy"
               title="Office Location"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border-[12px] border-dark-950/20"></div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-8">
           <div className="space-y-2">
              <h2 className="text-2xl font-bold">Start Your Journey</h2>
              <p className="text-slate-400">Fill out the form below and we'll get back to you within 24 hours.</p>
           </div>
           <InquiryForm selectedCourse={preSelectedCourse} />
        </div>
      </div>
    </div>
  );
};

export default Contact;
