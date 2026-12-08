import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, LogIn, LayoutDashboard, CalendarCheck, Video, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductDemo from '../components/ProductDemo';

const steps = [
  {
    icon: UserPlus,
    title: 'Create your account',
    description: 'Register as a student with your name, phone number, school, and grade level. It only takes a minute.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: LogIn,
    title: 'Sign in securely',
    description: 'Log in with your phone number or email and password to access your personal CareerScope dashboard.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: LayoutDashboard,
    title: 'Explore your dashboard',
    description: 'Use the sidebar to navigate learning materials, career explorer, grades, messages, documents, and your profile.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: CalendarCheck,
    title: 'Book a counseling session',
    description: 'Choose an approved counselor, pick a date and time, and confirm your one-on-one counseling appointment.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Video,
    title: 'Join your live session',
    description: 'Meet your counselor in a secure live one-on-one session for personalized career guidance and support.',
    color: 'bg-rose-50 text-rose-600',
  },
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-blue-700 text-white py-20">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6">
              <PlayIcon /> See CareerScope in action
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">How CareerScope works</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              From creating your account to meeting your counselor live, CareerScope makes career guidance simple for every Liberian student.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Interactive app demo</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Watch how a student registers, logs in, explores the dashboard, books a counselor, and joins a live one-on-one session.
            </p>
          </div>
          <ProductDemo />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Your journey, step by step</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Everything you need to move from uncertainty to a clear career plan.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${step.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-bold text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-50 border-y border-primary-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for real student support</h2>
              <p className="text-slate-600 mb-6">CareerScope connects students with real counselors, practical learning tools, and a safe place to plan their future.</p>
              <ul className="space-y-3">
                {['Personalized student dashboard', 'Verified counselor guidance', 'Booking and live one-on-one sessions', 'Career resources built for Liberia'].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Ready to get started?</h3>
              <p className="text-slate-600 mb-6">Create your account and take the first step toward your career.</p>
              <Link to="/login" className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors shadow-md">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
