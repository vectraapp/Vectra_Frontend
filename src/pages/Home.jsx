import { Link } from 'react-router-dom';
import {
  FiBook, FiVideo, FiCpu, FiUsers, FiShare2, FiArrowRight,
  FiCheck, FiTrendingUp, FiAward, FiUserPlus,
} from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const features = [
  {
    icon: FiBook,
    title: 'Past Questions',
    description: 'Access thousands of past questions from top Nigerian universities, organised by faculty, department, and course.',
    bg: 'bg-primary/10',
    color: 'text-primary',
  },
  {
    icon: FiVideo,
    title: 'Lecture Recordings',
    description: 'Record lectures on the mobile app and get automatic AI transcriptions. Access your recordings anywhere.',
    bg: 'bg-accent/10',
    color: 'text-accent',
  },
  {
    icon: FiCpu,
    title: 'AI Study Assistant',
    description: 'Chat with an AI assistant about your lectures, get summaries, quizzes, and instant answers to your study questions.',
    bg: 'bg-primary/10',
    color: 'text-primary',
  },
  {
    icon: FiUsers,
    title: 'Study Groups',
    description: 'Create or join study groups with classmates. Share resources and collaborate in real-time group chats.',
    bg: 'bg-accent/10',
    color: 'text-accent',
  },
  {
    icon: FiShare2,
    title: 'Easy Sharing',
    description: 'Share lectures and questions with classmates using simple share codes. Control who gets access.',
    bg: 'bg-primary/10',
    color: 'text-primary',
  },
  {
    icon: FiTrendingUp,
    title: 'Track Progress',
    description: 'Browse content organised by level and semester. Focus on what matters for your current courses.',
    bg: 'bg-accent/10',
    color: 'text-accent',
  },
];

const steps = [
  { step: 1, icon: FiUserPlus, title: 'Create Account', description: 'Sign up with your email and set up your student profile' },
  { step: 2, icon: FiBook, title: 'Select Your School', description: 'Choose your university, faculty, department, and level' },
  { step: 3, icon: FiTrendingUp, title: 'Browse & Study', description: 'Access past questions, AI chat, and study resources' },
  { step: 4, icon: FiAward, title: 'Ace Your Exams', description: 'Practice with real questions and AI-powered study tools' },
];

const stats = [
  { value: '5+', label: 'Universities' },
  { value: '10,000+', label: 'Past Questions' },
  { value: 'AI-Powered', label: 'Transcription' },
  { value: 'Free', label: 'To Sign Up' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="text-xl font-bold text-primary">Vectra</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/legal/terms" className="text-sm text-gray-500 hover:text-primary hidden sm:block">Terms</Link>
              <Link to="/legal/privacy" className="text-sm text-gray-500 hover:text-primary hidden sm:block">Privacy</Link>
              {user ? (
                <Link to="/my-courses" className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all">
                  Dashboard
                </Link>
              ) : (
                <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-sm font-medium">
                Built for Nigerian University Students
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Study Smarter with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-green-300">Vectra</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
                Access past questions, record lectures with AI transcription, chat with an AI study assistant, and collaborate in study groups — all in one platform.
              </p>

              {user ? (
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/my-courses" className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg">
                    Go to Dashboard <FiArrowRight className="ml-2" />
                  </Link>
                  <Link to="/browse" className="inline-flex items-center justify-center bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all">
                    Browse Questions
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/login" className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg">
                    Get Started Free <FiArrowRight className="ml-2" />
                  </Link>
                  <Link to="/login" className="inline-flex items-center justify-center bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all">
                    Sign In
                  </Link>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="hidden lg:grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-3xl font-bold text-accent mb-1">{s.value}</div>
                  <div className="text-gray-300 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile stats */}
          <div className="lg:hidden mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-bold text-accent">{s.value}</div>
                <div className="text-sm text-gray-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 70 960 80 720 70C480 60 240 30 0 40L0 80Z" fill="#F5F7FA" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-4">Features</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Everything You Need to Succeed</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">A complete study toolkit built specifically for Nigerian university students</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon size={22} className={f.color} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Get Started in Minutes</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center group">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-accent/40 to-accent/10 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent/80 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform relative">
                    <s.icon size={28} />
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shadow">
                      {s.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/90 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent rounded-full -translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Studying?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join students from OAU, UNILAG, UI, ABU, and UNN who are already using Vectra to prepare smarter.
            </p>
            <Link to="/login" className="inline-flex items-center justify-center bg-accent text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg">
              Create Free Account <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-primary text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="text-xl font-bold">Vectra</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-300">
              <Link to="/legal/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/legal/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <a href="mailto:legal@vectra.app" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm text-gray-400">2026 Vectra. Built for Nigerian students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
