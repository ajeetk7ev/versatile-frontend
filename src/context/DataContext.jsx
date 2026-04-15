import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const DEFAULT_COURSES = [
  {
    id: 1,
    title: "Full Stack Web Development",
    duration: "6 Months",
    fees: "$1200",
    description: "Master modern web technologies from React to Node.js and cloud deployment.",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: 2,
    title: "Advanced Data Science & AI",
    duration: "8 Months",
    fees: "$1500",
    description: "Deep dive into machine learning, neural networks, and big data analytics.",
    category: "Data Science",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    duration: "4 Months",
    fees: "$800",
    description: "Learn user-centric design principles, prototyping, and industry-standard tools.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: 4,
    title: "Cyber Security Professional",
    duration: "5 Months",
    fees: "$1300",
    description: "Protect systems and networks from digital attacks. Hands-on labs included.",
    category: "Security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    featured: true
  }
];

const DEFAULT_TRAINERS = [
  {
    id: 1,
    name: "Alex Rivera",
    expertise: "Lead Full Stack Developer",
    experience: "10+ Years",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    bio: "Ex-Google engineer with a passion for teaching modern architectures."
  },
  {
    id: 2,
    name: "Sarah Chen",
    expertise: "AI Specialist",
    experience: "8 Years",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
    bio: "Ph.D. in Computer Science, specializing in Large Language Models."
  },
  {
    id: 3,
    name: "David Kim",
    expertise: "Senior UX Architect",
    experience: "12 Years",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    bio: "Award-winning designer focused on accessible and intuitive interfaces."
  }
];

export const DataProvider = ({ children }) => {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('vi_courses');
    return saved ? JSON.parse(saved) : DEFAULT_COURSES;
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('vi_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vi_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('vi_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  const addInquiry = (inquiry) => {
    const newInquiry = { ...inquiry, id: Date.now(), date: new Date().toISOString() };
    setInquiries(prev => [newInquiry, ...prev]);
  };

  const addCourse = (course) => {
    setCourses(prev => [...prev, { ...course, id: Date.now() }]);
  };

  const updateCourse = (id, updatedCourse) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...updatedCourse, id } : c));
  };

  const deleteCourse = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  return (
    <DataContext.Provider value={{
      courses,
      trainers: DEFAULT_TRAINERS,
      inquiries,
      addInquiry,
      addCourse,
      updateCourse,
      deleteCourse
    }}>
      {children}
    </DataContext.Provider>
  );
};
