import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Heart, Users, Sparkles, GraduationCap, MapPin, Compass, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const values = [
  {
    icon: Target,
    title: 'Purpose-driven guidance',
    description: 'We help students discover careers that match their strengths, interests, and the opportunities around them.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Heart,
    title: 'Student first',
    description: 'Every feature is built to make career decisions clearer, more supportive, and more accessible for young people.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted support',
    description: 'We connect students with real counselors and practical tools in a safe, respectful learning environment.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Compass,
    title: 'Built for Liberia',
    description: 'CareerScope is grounded in the realities, schools, and aspirations of Liberian students and communities.',
    color: 'bg-amber-50 text-amber-600',
  },
];

const team = [
  {
    name: 'Samson Bryant',
    role: 'Founder & CEO',
    initials: 'SB',
    accent: 'from-primary-600 to-blue-600',
    bio: 'Leads CareerScope’s vision to give every student clear, confident direction for their future.',
  },
  {
    name: 'Jefferson Tiabia',
    role: 'Head of Operation and Logistic',
    initials: 'JT',
    accent: 'from-emerald-600 to-teal-600',
    bio: 'Oversees operations and logistics to ensure CareerScope delivers reliable support to students and schools.',
  },
  {
    name: 'Faith B. Kpana',
    role: 'Head of Finance',
    initials: 'FK',
    accent: 'from-amber-500 to-orange-600',
    bio: 'Manages financial planning and stewardship to keep CareerScope sustainable and impactful.',
  },
  {
    name: 'Mohammed M. Konneh',
    role: 'Head of Communication and School Engagement',
    initials: 'MK',
    accent: 'from-violet-600 to-indigo-600',
    bio: 'Builds strong relationships with schools and communities, making sure students know and access CareerScope.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 text-white py-20 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-slate-900 to-blue-950" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 text-gold-400" />
                About CareerScope
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Guiding Liberia’s next generation toward meaningful careers.
              </h1>
              <p className="text-lg text-white/85 leading-relaxed max-w-2xl">
                CareerScope is a career counseling platform built to help Liberian students discover their strengths, explore opportunities, and connect with counselors who care about their future.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: GraduationCap, label: 'Students supported', value: 'Career-ready' },
                  { icon: Users, label: 'Counselor guidance', value: 'Human-centered' },
                  { icon: MapPin, label: 'Rooted in', value: 'Liberia' },
                  { icon: Target, label: 'Focus', value: 'Future paths' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                      <Icon className="w-6 h-6 text-gold-400 mb-3" />
                      <p className="text-lg font-semibold text-white">{item.value}</p>
                      <p className="text-sm text-white/65 mt-1">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-primary-600 font-semibold uppercase tracking-wide text-sm mb-3">Our story</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why CareerScope was established</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  CareerScope was established to solve a real challenge facing many Liberian students: having big dreams but limited access to structured career guidance, mentorship, and practical information about future opportunities.
                </p>
                <p>
                  We bring students, counselors, and career resources into one platform where young people can explore career paths, receive guidance, book counseling sessions, and build confidence in the decisions that shape their lives.
                </p>
                <p>
                  From classrooms across Liberia to one-on-one counseling sessions, CareerScope exists to make sure no student has to plan their future alone.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="grid sm:grid-cols-2 gap-5">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${value.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{value.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary-600 font-semibold uppercase tracking-wide text-sm mb-3">Our team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The people behind CareerScope</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              A dedicated team working to open doors for students through guidance, access, and opportunity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-28 bg-gradient-to-r ${member.accent} relative`}>
                  <div className="absolute -bottom-10 left-6">
                    <div className="w-20 h-20 rounded-2xl bg-white p-1 shadow-lg">
                      <div className={`w-full h-full rounded-xl bg-gradient-to-br ${member.accent} flex items-center justify-center text-white text-xl font-bold`}>
                        {member.initials}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-14 px-6 pb-6">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-primary-700 font-medium text-sm mt-1">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mt-4">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto mb-8">
              To empower Liberian students with the guidance, knowledge, and support they need to choose careers with confidence and build a brighter future.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Link to="/how-it-works" className="px-8 py-4 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-md">
                See how it works
              </Link>
              <Link to="/login" className="px-8 py-4 rounded-full bg-white text-primary-700 font-semibold border-2 border-primary-600 hover:bg-primary-50 transition-colors">
                Join CareerScope
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
