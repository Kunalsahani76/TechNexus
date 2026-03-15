import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, Circle, Download, FileText, Menu, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { courseSections, courses } from '../data/mock-data';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';

export function CoursePlayerPage() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['s1', 's2']);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const course = courses[0];

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const totalLessons = courseSections.reduce((acc, section) => acc + section.lessons.length, 0);
  const completedLessons = courseSections.reduce(
    (acc, section) => acc + section.lessons.filter(l => l.completed).length,
    0
  );
  const progressPercentage = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="font-semibold truncate">{course.title}</h1>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Video Player */}
          <div className="aspect-video relative bg-slate-100 dark:bg-black">
            <img
              src="https://images.unsplash.com/photo-1753715613831-9e48eac86813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&h=1080&fit=crop"
              alt="Video placeholder"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                <div className="w-0 h-0 border-l-[24px] border-l-white border-y-[14px] border-y-transparent ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="rounded-lg bg-background/75 p-4 backdrop-blur-sm dark:bg-black/60">
                <h2 className="mb-2 font-semibold text-foreground dark:text-white">Advanced State Management with Redux</h2>
                <Progress value={45} className="h-1" />
              </div>
            </div>
          </div>

          {/* Course Info */}
          <div className="p-4 lg:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold mb-2">
                  Advanced State Management with Redux
                </h1>
                <p className="text-muted-foreground">
                  Learn how to manage complex application state using Redux and Redux Toolkit
                </p>
              </div>

              {/* Tabs */}
              <div className="border-b border-border mb-6">
                <div className="flex gap-6">
                  <button className="pb-3 border-b-2 border-primary text-primary font-semibold text-sm">
                    Overview
                  </button>
                  <button className="pb-3 text-muted-foreground hover:text-foreground font-semibold text-sm">
                    Notes
                  </button>
                  <button className="pb-3 text-muted-foreground hover:text-foreground font-semibold text-sm">
                    Q&A
                  </button>
                  <button className="pb-3 text-muted-foreground hover:text-foreground font-semibold text-sm">
                    Resources
                  </button>
                </div>
              </div>

              {/* Overview Content */}
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-3">About this Lesson</h3>
                  <p className="text-muted-foreground mb-4">
                    In this comprehensive lesson, you'll dive deep into Redux, one of the most popular state management libraries for React applications. We'll cover the core concepts, best practices, and modern approaches using Redux Toolkit.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="bg-secondary/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Duration</p>
                      <p className="font-semibold">22 minutes</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Difficulty</p>
                      <p className="font-semibold">Intermediate</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Resources</p>
                      <p className="font-semibold">5 files</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-3">What You'll Learn</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Understanding Redux architecture and data flow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Setting up Redux Toolkit in a React application</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Creating slices and reducers efficiently</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Handling async operations with createAsyncThunk</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-3">Downloadable Resources</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-sm">Redux Cheat Sheet.pdf</span>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-sm">Starter Code.zip</span>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sidebar - Course Content */}
        <div
          className={`${
            sidebarOpen ? 'block' : 'hidden'
          } lg:block fixed lg:relative inset-0 lg:inset-auto z-30 lg:z-0 lg:w-96 bg-card border-l border-border overflow-y-auto`}
        >
          <div className="sticky top-0 z-10 bg-card border-b border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Course Content</h3>
              <Button
                size="sm"
                variant="ghost"
                className="lg:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  {completedLessons} of {totalLessons} lessons
                </span>
                <span className="text-sm font-semibold">{progressPercentage}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>

          <div className="p-4 space-y-2">
            {courseSections.map((section) => (
              <div key={section.id} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                >
                  <span className="font-semibold text-sm">{section.title}</span>
                  {expandedSections.includes(section.id) ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {expandedSections.includes(section.id) && (
                  <div className="border-t border-border">
                    {section.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors border-b last:border-b-0 border-border"
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <div className="flex-1 text-left">
                          <p className="text-sm font-medium line-clamp-2">{lesson.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{lesson.duration}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
