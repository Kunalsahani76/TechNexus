import { Link } from 'react-router';
import { ArrowRight, Code, Smartphone, Brain, Database, Palette, Cloud, Search, Star, TrendingUp, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { CourseCard } from '../components/CourseCard';
import { courses, categories, testimonials, stats } from '../data/mock-data';
import { motion } from 'motion/react';
import { Progress } from '../components/ui/progress';
import bannerImage from '../../assests/banner.png';
import businessImage from '../../assests/business0.png';

const iconMap: Record<string, any> = {
  Code,
  Smartphone,
  Brain,
  Database,
  Palette,
  Cloud,
};

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.08),_transparent_24%),linear-gradient(135deg,#ffffff_0%,#f8fafc_52%,#eef2ff_100%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(64,76,255,0.14),_transparent_24%),linear-gradient(135deg,#141b2b_0%,#0b1120_52%,#090f1b_100%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(239,68,68,0.03),transparent_40%,rgba(59,130,246,0.05))] dark:bg-[linear-gradient(90deg,rgba(20,184,166,0.04),transparent_40%,rgba(56,189,248,0.05))]" />
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-24 relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute left-6 top-10 h-[72%] w-[72%] rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.12),_rgba(239,68,68,0.08)_58%,_transparent_74%)] blur-sm dark:bg-[radial-gradient(circle,_rgba(58,69,206,0.46),_rgba(23,31,70,0.24)_58%,_transparent_74%)]" />
              <div className="relative mx-auto max-w-[760px]">
                <img
                  src={bannerImage}
                  alt="Student learning online"
                  className="relative z-10 w-full object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.38)]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-[620px] justify-self-end text-foreground dark:text-white"
            >
              <h1 className="max-w-[12ch] text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-[4.4rem]">
                Improve Your Online Learning Experience Better Instantly
              </h1>

              <p className="mt-7 max-w-[58ch] text-sm font-medium leading-7 text-foreground/70 sm:text-base dark:text-white/78">
                We have 20k+ online courses &amp; 500K+ online registered student. Find your desired courses from them.
              </p>

              <div className="mt-9 flex overflow-hidden rounded-md bg-background/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-border backdrop-blur-sm dark:bg-white/30 dark:ring-white/8 dark:shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
                <input
                  type="text"
                  placeholder="Search Courses..."
                  className="h-14 flex-1 bg-transparent px-5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none dark:text-white dark:placeholder:text-white/72"
                />
                <button
                  type="button"
                  className="inline-flex h-14 w-16 items-center justify-center bg-sky-400 text-white transition-colors hover:bg-sky-500"
                  aria-label="Search courses"
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="h-11 w-11 rounded-full border-2 border-background bg-[linear-gradient(135deg,#f59e0b,#f97316)] dark:border-[#0c1322]" />
                    <div className="h-11 w-11 rounded-full border-2 border-background bg-[linear-gradient(135deg,#38bdf8,#2563eb)] dark:border-[#0c1322]" />
                    <div className="h-11 w-11 rounded-full border-2 border-background bg-[linear-gradient(135deg,#fda4af,#ec4899)] dark:border-[#0c1322]" />
                  </div>
                  <p className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                    500K+ People already trusted us.
                  </p>
                </div>

                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 text-base font-semibold text-lime-400 transition-colors hover:text-lime-300"
                >
                  View Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="courses" className="container mx-auto px-4 lg:px-8 py-20 scroll-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Explore Top Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover a wide range of courses across various technology domains
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to="/" className="block group">
                  <div className="bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.courseCount} courses
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="about" className="container mx-auto px-4 lg:px-8 py-20 scroll-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Courses</h2>
            <p className="text-muted-foreground">
              Hand-picked courses from our expert instructors
            </p>
          </div>
          <Link to="/">
            <Button variant="outline">
              View All
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section id="faq" className="container mx-auto px-4 lg:px-8 py-20 scroll-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Track Your Progress</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Monitor your learning journey with our comprehensive analytics dashboard
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-2xl border border-border p-8 max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Learning Streak</p>
                  <p className="text-2xl font-bold">24 Days</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Keep up the great work! 🔥</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Certificates Earned</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Showcase your achievements</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm">React Development</p>
                <p className="text-sm text-muted-foreground">65%</p>
              </div>
              <Progress value={65} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm">Machine Learning</p>
                <p className="text-sm text-muted-foreground">42%</p>
              </div>
              <Progress value={42} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm">UI/UX Design</p>
                <p className="text-sm text-muted-foreground">88%</p>
              </div>
              <Progress value={88} className="h-2" />
            </div>
          </div>

          <Link to="/dashboard" className="mt-8 block">
            <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
              Go to Dashboard
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Career Opportunity Section */}
      <section className="bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.08),_transparent_25%),linear-gradient(135deg,#ffffff_0%,#f8fafc_100%)] py-24 text-foreground dark:bg-[radial-gradient(circle_at_top_left,_rgba(67,56,202,0.16),_transparent_25%),linear-gradient(135deg,#0f1525_0%,#090d17_100%)] dark:text-white">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Expand Your Career <span className="text-[#4f7dff]">Opportunity</span>
            </h2>
            <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Opportunity With Our Courses
            </h3>
          </motion.div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute inset-x-12 bottom-8 h-24 rounded-full bg-[#3451d1]/10 blur-3xl dark:bg-[#3451d1]/20" />
              <img
                src={businessImage}
                alt="Student building business opportunities"
                className="relative mx-auto w-full max-w-[760px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto max-w-[760px] lg:mx-0"
            >
              <h3 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Our Students Are <span className="text-[#4f7dff]">Our Strength</span>
              </h3>
              <h4 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                See What They Say About Us
              </h4>
              <p className="mt-10 max-w-3xl text-base leading-8 text-foreground/70 dark:text-white/78">
                Our learners grow faster with expert-led programs, practical lessons, and career-focused projects.
                From skill building to job readiness, we help students turn learning into real opportunity and lasting confidence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">What Our Students Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful students who transformed their careers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="bg-card rounded-xl border border-border p-6 h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container mx-auto px-4 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500" />
          <div className="relative px-8 lg:px-16 py-16 lg:py-20 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Start Your Learning Journey Today
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join millions of learners and take the next step in your career. Access all courses with our premium membership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/instructor">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Become an Instructor
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
