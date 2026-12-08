import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, BookOpen, Award, MessageSquare, User,
  ClipboardList, Video, Mic, Camera, PhoneOff, Send,
  CheckCircle2, Clock, Play, Pause, ChevronRight,
} from 'lucide-react';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Calendar, label: 'Calendar' },
  { icon: BookOpen, label: 'Learning Portal' },
  { icon: Award, label: 'My Grades' },
  { icon: MessageSquare, label: 'Live Sessions' },
  { icon: ClipboardList, label: 'Career Explorer' },
  { icon: User, label: 'My Profile' },
];

const scenes = [
  { id: 'register', label: 'Create account', caption: 'Students create a free account with their school details in minutes.' },
  { id: 'login', label: 'Sign in', caption: 'Log in securely to access your personal career guidance space.' },
  { id: 'dashboard', label: 'Dashboard', caption: 'Navigate your dashboard and sidebar to access learning, careers, sessions, and more.' },
  { id: 'booking', label: 'Book session', caption: 'Choose a counselor and book a one-on-one counseling session that fits your schedule.' },
  { id: 'live', label: 'Live session', caption: 'Join a secure live one-on-one counseling session with your counselor.' },
];

function BrowserFrame({ children, url }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 border-b border-slate-200">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-2 sm:mx-6">
          <div className="bg-white border border-slate-200 rounded-md px-3 py-1.5 text-[11px] sm:text-xs text-slate-500 text-center truncate">
            careerscope.site{url}
          </div>
        </div>
        <div className="hidden sm:block w-10" />
      </div>
      <div className="bg-slate-50">{children}</div>
    </div>
  );
}

function DemoSidebar({ activeIndex }) {
  return (
    <div className="hidden md:flex w-44 lg:w-52 bg-white border-r border-slate-200 flex-col py-4 shrink-0">
      <div className="px-4 mb-4 flex items-center gap-2">
        <img src="/assets/careerscope_logo.png" alt="" className="h-7 w-auto" />
        <span className="font-bold text-sm text-slate-900">CareerScope</span>
      </div>
      <div className="px-2 space-y-1">
        {sidebarItems.map((item, i) => {
          const Icon = item.icon;
          const active = i === activeIndex;
          return (
            <div
              key={item.label}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all duration-500 ${
                active ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="font-medium truncate">{item.label}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-auto px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">SM</div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">Sarah Morris</p>
            <p className="text-[10px] text-slate-500">Student</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegisterScene() {
  const fields = [
    { label: 'First name', value: 'Sarah' },
    { label: 'Last name', value: 'Morris' },
    { label: 'Phone number', value: '+231 77 123 4567' },
    { label: 'School', value: 'St. Mary\'s High School' },
  ];
  return (
    <div className="min-h-[340px] sm:min-h-[400px] flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-5 sm:p-7">
        <div className="text-center mb-5">
          <img src="/assets/careerscope_logo.png" alt="" className="h-10 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900">Create your student account</h3>
          <p className="text-xs text-slate-500 mt-1">Start your career journey in Liberia</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {fields.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.12 }}
            >
              <label className="block text-[11px] font-medium text-slate-600 mb-1">{f.label}</label>
              <div className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                {f.value}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-4"
        >
          <label className="block text-[11px] font-medium text-slate-600 mb-1">Password</label>
          <div className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-400 tracking-widest">••••••••</div>
        </motion.div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="mt-5 w-full py-3 rounded-lg bg-primary-600 text-white font-semibold text-sm shadow-md"
        >
          Create account
        </motion.button>
      </div>
    </div>
  );
}
function LoginScene() {
  return (
    <div className="min-h-[340px] sm:min-h-[400px] flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">
        <div className="text-center mb-6">
          <img src="/assets/careerscope_logo.png" alt="" className="h-12 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-slate-900">Welcome back</h3>
          <p className="text-sm text-slate-500 mt-1">Sign in to CareerScope</p>
        </div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Phone or email</label>
            <div className="px-3 py-3 rounded-lg bg-slate-50 border border-primary-200 text-sm text-slate-800 ring-2 ring-primary-100">
              +231 77 123 4567
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Password</label>
            <div className="px-3 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-400 tracking-widest">••••••••</div>
          </div>
          <button className="w-full py-3 rounded-lg bg-primary-600 text-white font-semibold shadow-md">Sign in</button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-4 flex items-center justify-center gap-2 text-xs text-green-700 bg-green-50 rounded-lg py-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Secure login to your dashboard</span>
        </motion.div>
      </div>
    </div>
  );
}

function DashboardScene() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sequence = [0, 2, 4, 5, 0];
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % sequence.length;
      setActive(sequence[i]);
    }, 900);
    return () => clearInterval(t);
  }, []);

  const panels = {
    0: {
      title: 'Welcome back, Sarah 👋',
      body: (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[{ l: 'Career matches', v: '12', c: 'bg-blue-50 text-blue-700' }, { l: 'Sessions booked', v: '2', c: 'bg-green-50 text-green-700' }, { l: 'Learning tasks', v: '5', c: 'bg-amber-50 text-amber-700' }].map((s) => (
            <div key={s.l} className={`rounded-xl p-4 ${s.c}`}>
              <p className="text-2xl font-bold">{s.v}</p>
              <p className="text-[11px] sm:text-xs font-medium mt-1 opacity-80">{s.l}</p>
            </div>
          ))}
        </div>
      ),
    },
    2: {
      title: 'Learning Portal',
      body: (
        <div className="space-y-3">
          {[{ t: 'Career Goals Worksheet', s: 'Assignment', d: 'Due Apr 12' }, { t: 'Introduction to Healthcare', s: 'Lesson', d: 'In progress' }].map((m) => (
            <div key={m.t} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{m.t}</p>
                <p className="text-xs text-slate-500">{m.s} • {m.d}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>
          ))}
        </div>
      ),
    },
    4: {
      title: 'Live Sessions',
      body: (
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">Career Planning Session</p>
              <p className="text-xs text-slate-500 mt-1">With Counselor James • Today, 2:00 PM</p>
            </div>
            <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Confirmed</span>
          </div>
        </div>
      ),
    },
    5: {
      title: 'Career Explorer',
      body: (
        <div className="grid grid-cols-2 gap-3">
          {[{ n: 'Medicine', i: '🏥' }, { n: 'Engineering', i: '⚙️' }, { n: 'Technology', i: '💻' }, { n: 'Education', i: '📚' }].map((c) => (
            <div key={c.n} className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
              <span className="text-2xl">{c.i}</span>
              <span className="text-sm font-medium text-slate-800">{c.n}</span>
            </div>
          ))}
        </div>
      ),
    },
  };

  const panel = panels[active] || panels[0];

  return (
    <div className="min-h-[340px] sm:min-h-[400px] flex">
      <DemoSidebar activeIndex={active} />
      <div className="flex-1 min-w-0 p-4 sm:p-6">
        <div className="md:hidden flex gap-2 mb-4 overflow-x-auto pb-1">
          {sidebarItems.slice(0, 5).map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs whitespace-nowrap ${i === active ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
                <Icon className="w-3.5 h-3.5" />{item.label}
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-primary-600 font-semibold uppercase tracking-wide">Student dashboard</p>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">{panel.title}</h3>
          </div>
          <div className="hidden sm:flex w-9 h-9 rounded-full bg-primary-100 text-primary-700 items-center justify-center text-sm font-bold">SM</div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {panel.body}
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 p-3 rounded-xl bg-primary-50 border border-primary-100 text-xs sm:text-sm text-primary-800">
          <span className="font-semibold">Tip:</span> Use the sidebar to move between learning, bookings, messages, and your profile.
        </div>
      </div>
    </div>
  );
}
function BookingScene() {
  return (
    <div className="min-h-[340px] sm:min-h-[400px] flex">
      <DemoSidebar activeIndex={1} />
      <div className="flex-1 min-w-0 p-4 sm:p-6">
        <p className="text-xs text-primary-600 font-semibold uppercase tracking-wide">Appointments</p>
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 mb-4">Book a counseling session</h3>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-900 mb-3">Select a counselor</p>
            <div className="space-y-3">
              {[
                { name: 'James Kollie', role: 'Career Counselor', active: true },
                { name: 'Mary Doe', role: 'Academic Counselor', active: false },
              ].map((c) => (
                <div key={c.name} className={`flex items-center gap-3 p-3 rounded-xl border ${c.active ? 'border-primary-300 bg-primary-50 ring-2 ring-primary-100' : 'border-slate-200 bg-white'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${c.active ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.role}</p>
                  </div>
                  {c.active && <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-900 mb-3">Session details</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <Calendar className="w-4 h-4 text-primary-600" />
                <div>
                  <p className="text-xs text-slate-500">Date</p>
                  <p className="text-sm font-medium text-slate-900">Thursday, April 10, 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <Clock className="w-4 h-4 text-primary-600" />
                <div>
                  <p className="text-xs text-slate-500">Time</p>
                  <p className="text-sm font-medium text-slate-900">2:00 PM – 2:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <Video className="w-4 h-4 text-primary-600" />
                <div>
                  <p className="text-xs text-slate-500">Session type</p>
                  <p className="text-sm font-medium text-slate-900">One-on-one live counseling</p>
                </div>
              </div>
              <motion.button
                initial={{ scale: 0.98 }}
                animate={{ scale: [0.98, 1, 0.98] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="w-full mt-2 py-3 rounded-lg bg-primary-600 text-white font-semibold text-sm shadow-md"
              >
                Confirm booking
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function LiveScene() {
  return (
    <div className="min-h-[340px] sm:min-h-[400px] flex">
      <DemoSidebar activeIndex={4} />
      <div className="flex-1 min-w-0 p-4 sm:p-6 bg-slate-900">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-xs text-green-400 font-semibold uppercase tracking-wide flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Live now
            </p>
            <h3 className="text-lg font-bold text-white mt-1">One-on-one Career Counseling</h3>
            <p className="text-xs text-slate-400">With Counselor James Kollie</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 bg-slate-800 px-3 py-2 rounded-lg">
            <Clock className="w-4 h-4" /> 12:45
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="relative rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 aspect-video flex items-center justify-center border border-slate-700 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-600 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg">JK</div>
            <div className="absolute bottom-2 left-2 text-[10px] sm:text-xs text-white bg-black/50 px-2 py-1 rounded">James Kollie (Counselor)</div>
          </div>
          <div className="relative rounded-xl bg-gradient-to-br from-blue-900 to-slate-800 aspect-video flex items-center justify-center border border-slate-700 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg">SM</div>
            <div className="absolute bottom-2 left-2 text-[10px] sm:text-xs text-white bg-black/50 px-2 py-1 rounded">You (Sarah)</div>
            <div className="absolute top-2 right-2 flex gap-1">
              <span className="p-1.5 rounded bg-black/50 text-white"><Mic className="w-3 h-3" /></span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-700 text-white flex items-center justify-center"><Mic className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-700 text-white flex items-center justify-center"><Camera className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-700 text-white flex items-center justify-center"><MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div className="w-12 h-10 sm:w-14 sm:h-11 rounded-full bg-red-500 text-white flex items-center justify-center"><PhoneOff className="w-4 h-4 sm:w-5 sm:h-5" /></div>
        </div>
        <div className="mt-4 hidden sm:flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2 border border-slate-700">
          <p className="text-xs text-slate-400 flex-1">Share a message with your counselor...</p>
          <Send className="w-4 h-4 text-primary-400" />
        </div>
      </div>
    </div>
  );
}
const sceneComponents = {
  register: RegisterScene,
  login: LoginScene,
  dashboard: DashboardScene,
  booking: BookingScene,
  live: LiveScene,
};

const sceneUrls = {
  register: '/login?tab=register',
  login: '/login',
  dashboard: '/student/dashboard',
  booking: '/student/appointments',
  live: '/classroom/session',
};

export default function ProductDemo({ compact = false }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % scenes.length);
    }, 3600);
    return () => clearInterval(t);
  }, [playing]);

  const scene = scenes[index];
  const Scene = sceneComponents[scene.id];

  return (
    <div className={compact ? '' : ''}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => { setIndex(i); setPlaying(false); }}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                i === index ? 'bg-primary-600 text-white shadow' : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:border-primary-300"
          aria-label={playing ? 'Pause demo' : 'Play demo'}
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <BrowserFrame url={sceneUrls[scene.id]}>
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
      </BrowserFrame>

      <div className="mt-4 flex items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">Step {index + 1}/{scenes.length}:</span> {scene.caption}
        </p>
        <div className="flex gap-1.5 shrink-0 pt-1">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to ${s.label}`}
              onClick={() => { setIndex(i); setPlaying(false); }}
              className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-primary-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
