export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorAvatar: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  students: number;
  duration: string;
  lessons: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  tags: string[];
  lastUpdated: string;
  bestseller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  courseCount: number;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface EnrolledCourse extends Course {
  progress: number;
  lastWatched: string;
  nextLesson: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl: string;
  resources?: string[];
}

export interface CourseSection {
  id: string;
  title: string;
  lessons: Lesson[];
}

export const categories: Category[] = [
  { id: '1', name: 'Web Development', icon: 'Code', courseCount: 245, color: 'from-purple-500 to-blue-500' },
  { id: '2', name: 'Mobile App Development', icon: 'Smartphone', courseCount: 189, color: 'from-blue-500 to-cyan-500' },
  { id: '3', name: 'Artificial Intelligence', icon: 'Brain', courseCount: 156, color: 'from-violet-500 to-purple-500' },
  { id: '4', name: 'Data Science', icon: 'Database', courseCount: 198, color: 'from-indigo-500 to-blue-500' },
  { id: '5', name: 'UI/UX Design', icon: 'Palette', courseCount: 167, color: 'from-pink-500 to-purple-500' },
  { id: '6', name: 'Cloud Computing', icon: 'Cloud', courseCount: 134, color: 'from-cyan-500 to-blue-500' },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Complete React & Next.js Developer Bootcamp 2026',
    description: 'Master React, Next.js, TypeScript, and modern web development. Build production-ready applications.',
    instructor: 'Sarah Johnson',
    instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&h=450&fit=crop',
    price: 89.99,
    originalPrice: 149.99,
    rating: 4.8,
    reviewCount: 12543,
    students: 45678,
    duration: '42 hours',
    lessons: 285,
    level: 'Intermediate',
    category: 'Web Development',
    tags: ['React', 'Next.js', 'TypeScript', 'Web Development'],
    lastUpdated: 'March 2026',
    bestseller: true,
  },
  {
    id: '2',
    title: 'Machine Learning & AI Masterclass',
    description: 'Learn machine learning, deep learning, and AI from scratch. Includes Python, TensorFlow, and PyTorch.',
    instructor: 'Dr. Michael Chen',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&h=450&fit=crop',
    price: 99.99,
    originalPrice: 179.99,
    rating: 4.9,
    reviewCount: 8932,
    students: 32456,
    duration: '56 hours',
    lessons: 342,
    level: 'Advanced',
    category: 'Artificial Intelligence',
    tags: ['Machine Learning', 'AI', 'Python', 'TensorFlow'],
    lastUpdated: 'February 2026',
    bestseller: true,
  },
  {
    id: '3',
    title: 'iOS & Swift Development - Build 20 Apps',
    description: 'Complete iOS development course. Learn Swift, SwiftUI, and build real-world applications.',
    instructor: 'Emma Wilson',
    instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&h=450&fit=crop',
    price: 79.99,
    originalPrice: 139.99,
    rating: 4.7,
    reviewCount: 6754,
    students: 28934,
    duration: '38 hours',
    lessons: 246,
    level: 'Beginner',
    category: 'Mobile App Development',
    tags: ['iOS', 'Swift', 'SwiftUI', 'Mobile'],
    lastUpdated: 'March 2026',
  },
  {
    id: '4',
    title: 'Data Science Complete Course 2026',
    description: 'Master data science with Python, pandas, NumPy, matplotlib, and machine learning algorithms.',
    instructor: 'James Martinez',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&h=450&fit=crop',
    price: 84.99,
    originalPrice: 159.99,
    rating: 4.8,
    reviewCount: 9876,
    students: 38765,
    duration: '48 hours',
    lessons: 298,
    level: 'Intermediate',
    category: 'Data Science',
    tags: ['Data Science', 'Python', 'Machine Learning', 'Analytics'],
    lastUpdated: 'January 2026',
    bestseller: true,
  },
  {
    id: '5',
    title: 'UI/UX Design Masterclass - Figma to Code',
    description: 'Learn professional UI/UX design, Figma, design systems, and how to work with developers.',
    instructor: 'Olivia Brown',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop',
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.9,
    reviewCount: 7234,
    students: 31245,
    duration: '32 hours',
    lessons: 189,
    level: 'Beginner',
    category: 'UI/UX Design',
    tags: ['UI/UX', 'Figma', 'Design', 'Product Design'],
    lastUpdated: 'February 2026',
  },
  {
    id: '6',
    title: 'AWS Cloud Architect Certification Prep',
    description: 'Complete AWS preparation course. Learn cloud architecture, DevOps, and pass certification exams.',
    instructor: 'David Lee',
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=450&fit=crop',
    price: 94.99,
    originalPrice: 169.99,
    rating: 4.7,
    reviewCount: 5432,
    students: 24567,
    duration: '44 hours',
    lessons: 267,
    level: 'Advanced',
    category: 'Cloud Computing',
    tags: ['AWS', 'Cloud', 'DevOps', 'Architecture'],
    lastUpdated: 'March 2026',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Thompson',
    role: 'Full Stack Developer at Google',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    content: 'TechNexus completely transformed my career. The courses are incredibly well-structured and the instructors are industry experts. I landed my dream job within 3 months of completing the React bootcamp!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Maria Garcia',
    role: 'Data Scientist at Microsoft',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    content: 'The Data Science course exceeded my expectations. The hands-on projects and real-world examples made complex concepts easy to understand. Highly recommend for anyone looking to break into tech!',
    rating: 5,
  },
  {
    id: '3',
    name: 'Robert Kim',
    role: 'iOS Developer at Apple',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: 'Best investment I\'ve made in my education. The iOS development course is comprehensive and up-to-date. The instructor support is amazing, and the community is incredibly helpful.',
    rating: 5,
  },
];

export const enrolledCourses: EnrolledCourse[] = [
  {
    ...courses[0],
    progress: 65,
    lastWatched: 'Advanced State Management with Redux',
    nextLesson: 'Server-Side Rendering with Next.js',
  },
  {
    ...courses[1],
    progress: 42,
    lastWatched: 'Neural Networks Fundamentals',
    nextLesson: 'Deep Learning with TensorFlow',
  },
  {
    ...courses[4],
    progress: 88,
    lastWatched: 'Design System Implementation',
    nextLesson: 'Prototyping Advanced Interactions',
  },
];

export const courseSections: CourseSection[] = [
  {
    id: 's1',
    title: 'Getting Started',
    lessons: [
      { id: 'l1', title: 'Welcome to the Course', duration: '5:30', completed: true, videoUrl: '' },
      { id: 'l2', title: 'Setting Up Your Environment', duration: '12:45', completed: true, videoUrl: '' },
      { id: 'l3', title: 'Course Overview and Roadmap', duration: '8:20', completed: true, videoUrl: '' },
    ],
  },
  {
    id: 's2',
    title: 'React Fundamentals',
    lessons: [
      { id: 'l4', title: 'Introduction to React', duration: '15:30', completed: true, videoUrl: '' },
      { id: 'l5', title: 'Components and Props', duration: '22:15', completed: true, videoUrl: '' },
      { id: 'l6', title: 'State and Lifecycle', duration: '18:45', completed: true, videoUrl: '' },
      { id: 'l7', title: 'Handling Events', duration: '14:20', completed: false, videoUrl: '' },
    ],
  },
  {
    id: 's3',
    title: 'Advanced Concepts',
    lessons: [
      { id: 'l8', title: 'Hooks Deep Dive', duration: '28:30', completed: false, videoUrl: '' },
      { id: 'l9', title: 'Context API', duration: '20:15', completed: false, videoUrl: '' },
      { id: 'l10', title: 'Performance Optimization', duration: '25:45', completed: false, videoUrl: '' },
    ],
  },
];

export const stats = {
  totalStudents: '2.5M+',
  totalCourses: '5,000+',
  expertInstructors: '1,200+',
  successRate: '95%',
};