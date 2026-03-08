import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Subject, Note } from '../types';
import { storage } from '../services/storageService';
import { 
  LayoutDashboard, 
  BookOpen, 
  LogOut, 
  ChevronRight, 
  GraduationCap,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  Code2,
  BarChart3,
  Coins,
  Search,
  Bell,
  Sparkles,
  Users,
  Shield
} from 'lucide-react';
import NotesSection from './NotesSection';
import QuestionsSection from './QuestionsSection';
import AITutor from './AITutor';
import { motion, AnimatePresence } from 'motion/react';

const SUBJECTS: { id: Subject; icon: any; color: string }[] = [
  { id: 'Applied Mathematics I', icon: Calculator, color: 'bg-blue-500' },
  { id: 'English 2', icon: BookOpen, color: 'bg-rose-500' },
  { id: 'Global Trends', icon: BarChart3, color: 'bg-emerald-500' },
  { id: 'Inclusiveness', icon: Users, color: 'bg-purple-500' },
  { id: 'Emerging Technologies', icon: Sparkles, color: 'bg-amber-500' },
  { id: 'Computer Programming', icon: Code2, color: 'bg-indigo-500' },
  { id: 'Public Service Ethics and Human Dynamics', icon: Shield, color: 'bg-teal-500' },
];

export default function Dashboard() {
  const { user, logout, updateProfileName } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [activeTab, setActiveTab] = useState<'notes' | 'questions' | 'tutor'>('notes');
  const [notes, setNotes] = useState<Note[]>([]);
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [newName, setNewName] = useState('');

  const loadNotes = async () => {
    if (!user || !selectedSubject) return;
    const fetchedNotes = await storage.getNotes(user.uid, selectedSubject);
    setNotes(fetchedNotes);
  };

  useEffect(() => {
    loadNotes();
  }, [user, selectedSubject]);

  useEffect(() => {
    if (user && !user.displayName) {
      setShowNamePrompt(true);
    }
  }, [user]);

  const handleUpdateName = async () => {
    if (!newName.trim()) return;
    await updateProfileName(newName.trim());
    setShowNamePrompt(false);
  };

  const handleLogout = () => logout();

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Name Prompt Modal */}
      <AnimatePresence>
        {showNamePrompt && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-stone-900/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
                <Users className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-stone-900 mb-2">What should we call you?</h2>
              <p className="text-stone-500 mb-8 text-sm">Personalize your learning experience with a display name.</p>
              <input 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl mb-6 outline-none focus:ring-2 focus:ring-emerald-500 text-lg font-medium"
                onKeyDown={(e) => e.key === 'Enter' && handleUpdateName()}
              />
              <button 
                onClick={handleUpdateName}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95"
              >
                Start Learning
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2 border-b border-stone-100">
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-stone-900 text-lg">EduGenius</span>
        </div>

        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setSelectedSubject(null)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
              !selectedSubject ? 'bg-emerald-50 text-emerald-700' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>

          <div className="pt-4 pb-2 px-4 text-xs font-bold text-stone-400 uppercase tracking-wider">
            Subjects
          </div>

          {SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setSelectedSubject(sub.id);
                setActiveTab('notes');
              }}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl transition-colors ${
                selectedSubject === sub.id ? 'bg-emerald-50 text-emerald-700' : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              <sub.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{sub.id}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-stone-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-stone-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-stone-200 px-8 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4 flex-grow">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                placeholder="Search notes, questions..." 
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-stone-200">
              <div className="text-right">
                <p className="text-sm font-bold text-stone-900">
                  {user?.displayName || user?.email?.split('@')[0]}
                </p>
                <p className="text-xs text-stone-500">Student</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                {(user?.displayName?.[0] || user?.email?.[0] || '?').toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {!selectedSubject ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-stone-900">
                    Welcome back, {user?.displayName || user?.email?.split('@')[0]}!
                  </h1>
                  <p className="text-stone-500 mt-1">Ready to continue your learning journey?</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {SUBJECTS.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setSelectedSubject(sub.id);
                        setActiveTab('notes');
                      }}
                      className="group bg-white p-6 rounded-3xl border border-stone-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all text-left"
                    >
                      <div className={`w-12 h-12 ${sub.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-stone-100`}>
                        <sub.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-stone-900 mb-2">{sub.id}</h3>
                      <div className="flex items-center justify-between text-stone-500 text-sm">
                        <span>View Materials</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="subject"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-5xl mx-auto"
              >
                <div className="flex items-center gap-4 mb-8">
                  <button 
                    onClick={() => setSelectedSubject(null)}
                    className="p-2 hover:bg-stone-200 rounded-xl transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 rotate-180" />
                  </button>
                  <h1 className="text-3xl font-bold text-stone-900">{selectedSubject}</h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-stone-200/50 rounded-2xl mb-8 w-fit">
                  {[
                    { id: 'notes', label: 'Short Notes', icon: BookOpen },
                    { id: 'questions', label: 'Questions', icon: GraduationCap },
                    { id: 'tutor', label: 'AI Tutor', icon: Sparkles },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${
                        activeTab === tab.id 
                          ? 'bg-white text-emerald-700 shadow-sm' 
                          : 'text-stone-500 hover:text-stone-700'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="min-h-[400px]">
                  {activeTab === 'notes' && <NotesSection subject={selectedSubject} notes={notes} onNotesChange={loadNotes} />}
                  {activeTab === 'questions' && <QuestionsSection subject={selectedSubject} notes={notes} />}
                  {activeTab === 'tutor' && <AITutor subject={selectedSubject} notes={notes} />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
