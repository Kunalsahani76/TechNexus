import { Star, Users, Clock, BookOpen } from 'lucide-react';
import { Link } from 'react-router';
import { Course } from '../data/mock-data';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/course/${course.id}`} className="block group">
        <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
          {/* Thumbnail */}
          <div className="relative overflow-hidden aspect-video">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {course.bestseller && (
              <Badge className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-orange-500 border-0">
                Bestseller
              </Badge>
            )}
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
              {course.level}
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Category */}
            <p className="text-xs text-primary mb-2">{course.category}</p>

            {/* Title */}
            <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {course.title}
            </h3>

            {/* Instructor */}
            <div className="flex items-center gap-2 mb-3">
              <img
                src={course.instructorAvatar}
                alt={course.instructor}
                className="w-6 h-6 rounded-full"
              />
              <p className="text-sm text-muted-foreground">{course.instructor}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span>{course.rating}</span>
                <span className="text-xs">({course.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span className="text-xs">{course.students.toLocaleString()}</span>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                <span>{course.lessons} lessons</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">${course.price}</span>
              {course.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${course.originalPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
