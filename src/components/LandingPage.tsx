import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Shield, 
  Users,
  MessageSquare,
  FileText,
  BrainCircuit
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-stone-900 tracking-tight">EduGenius</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">How it Works</a>
            <a href="#testimonials" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onGetStarted}
              className="text-sm font-semibold text-stone-600 hover:text-stone-900 transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={onGetStarted}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold mb-8 border border-emerald-100">
                <Sparkles className="w-4 h-4" />
                Next-Gen Learning Platform
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-stone-900 leading-[1.1] mb-8 tracking-tight">
                Study Smarter, Not Harder with <span className="text-emerald-600">AI Intelligence</span>
              </h1>
              <p className="text-xl text-stone-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                The only study assistant that actually reads your notes. Ground your AI tutor in your own materials for 100% relevant help.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={onGetStarted}
                  className="w-full sm:w-auto bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-200 group"
                >
                  Start Studying Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto bg-white text-stone-900 border border-stone-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-stone-50 transition-all">
                  Watch Video
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100/50 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-[120px]"></div>
        </div>
      </section>

      {/* Section 2: Features */}
      <section id="features" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">Core Features</h2>
            <h3 className="text-4xl font-extrabold text-stone-900 mb-6">Built for University Excellence</h3>
            <p className="text-stone-600 max-w-2xl mx-auto">We've combined the best study methods with cutting-edge AI to give you an unfair advantage.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Grounded AI Tutor",
                desc: "Unlike generic AI, our tutor only uses YOUR notes to answer questions, ensuring accuracy for your specific curriculum.",
                icon: BrainCircuit,
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                title: "PDF Intelligence",
                desc: "Upload your lecture slides or textbooks. Our system extracts the core concepts instantly for your review.",
                icon: FileText,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                title: "Smart Question Bank",
                desc: "Keep track of difficult questions. AI can even generate practice exams based on your weakest areas.",
                icon: MessageSquare,
                color: "text-purple-600",
                bg: "bg-purple-50"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-10 rounded-[2.5rem] bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-8`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h4 className="text-2xl font-bold text-stone-900 mb-4">{feature.title}</h4>
                <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: How it Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">The Process</h2>
              <h3 className="text-4xl font-extrabold text-stone-900 mb-8">Master any subject in 3 steps</h3>
              <div className="space-y-10">
                {[
                  { step: "01", title: "Import Materials", desc: "Upload PDFs or type your notes directly into our subject-specific folders." },
                  { step: "02", title: "AI Analysis", desc: "Our AI processes your content, creating a knowledge base unique to your studies." },
                  { step: "03", title: "Interactive Learning", desc: "Chat with your tutor, generate summaries, and take AI-powered practice exams." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="text-4xl font-black text-stone-100 select-none">{item.step}</div>
                    <div>
                      <h4 className="text-xl font-bold text-stone-900 mb-2">{item.title}</h4>
                      <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-stone-50 rounded-[3rem] border border-stone-100 overflow-hidden shadow-inner flex items-center justify-center p-12">
                <div className="w-full h-full bg-white rounded-3xl shadow-2xl border border-stone-100 p-8 flex flex-col gap-6">
                   <div className="flex items-center gap-3 border-b border-stone-50 pb-4">
                     <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
                       <Sparkles className="w-5 h-5 text-white" />
                     </div>
                     <span className="font-bold text-stone-900">AI Tutor Analysis</span>
                   </div>
                   <div className="space-y-3">
                     <div className="h-3 bg-stone-100 rounded-full w-full"></div>
                     <div className="h-3 bg-stone-100 rounded-full w-5/6"></div>
                     <div className="h-3 bg-stone-100 rounded-full w-4/6"></div>
                   </div>
                   <div className="mt-auto p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                     <p className="text-xs font-bold text-emerald-700 uppercase mb-1">Key Insight</p>
                     <p className="text-sm text-emerald-900">Based on your Physics notes, you should focus more on Thermodynamics laws.</p>
                   </div>
                </div>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Social Proof / CTA */}
      <section id="testimonials" className="py-24 bg-stone-900 text-white rounded-[4rem] mx-4 mb-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-4">Trusted by Students</h2>
            <h3 className="text-4xl font-bold">Join 10,000+ university students</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { name: "Sarah J.", role: "Medical Student", quote: "The AI tutor actually understands my medical notes. It's like having a personal professor 24/7." },
              { name: "David K.", role: "CS Major", quote: "Uploading my lecture slides and getting instant summaries saved me hours during finals week." },
              { name: "Elena R.", role: "Economics", quote: "The question bank feature helped me track exactly what I didn't know. Highly recommended!" }
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex gap-1 text-emerald-400 mb-4">
                  {[...Array(5)].map((_, i) => <Zap key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-stone-300 italic mb-6">"{t.quote}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-stone-500 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-emerald-600 rounded-[3rem] p-12 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-4xl font-bold mb-6">Ready to transform your study habits?</h4>
              <p className="text-emerald-100 mb-10 max-w-xl mx-auto text-lg">Get started today and experience the future of university learning.</p>
              <button 
                onClick={onGetStarted}
                className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-stone-50 transition-all shadow-2xl"
              >
                Create Free Account
              </button>
            </div>
            {/* Abstract background for CTA */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-stone-900 tracking-tight">EduGenius</span>
          </div>
          <div className="flex gap-8 text-sm text-stone-500 font-medium">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Contact Us</a>
          </div>
          <p className="text-sm text-stone-400">© 2024 EduGenius AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
