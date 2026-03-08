import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Question, Subject, Note } from '../types';
import { Plus, Trash2, HelpCircle, Loader2, Sparkles, X, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { generateExamQuestions } from '../services/geminiService';
import { storage } from '../services/storageService';
import { motion, AnimatePresence } from 'motion/react';

interface QuestionsSectionProps {
  subject: Subject;
  notes: Note[];
}

export default function QuestionsSection({ subject, notes }: QuestionsSectionProps) {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [newQuestion, setNewQuestion] = useState('');
  const [studyMode, setStudyMode] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    if (!user) return;
    const loadQuestions = async () => {
      const data = await storage.getQuestions(user.uid, subject);
      setQuestions(data);
    };
    loadQuestions();
  }, [user, subject]);

  const handleAdd = async () => {
    if (!user || !newQuestion) return;
    setLoading(true);
    try {
      await storage.saveQuestion({
        userId: user.uid,
        subject,
        question: newQuestion
      });
      const updatedQuestions = await storage.getQuestions(user.uid, subject);
      setQuestions(updatedQuestions);
      setNewQuestion('');
      setIsAdding(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (confirm('Are you sure you want to delete this question?')) {
      try {
        await storage.deleteQuestion(user.uid, id);
        const updatedQuestions = await storage.getQuestions(user.uid, subject);
        setQuestions(updatedQuestions);
      } catch (err: any) {
        console.error('Delete error:', err);
        alert(`Failed to delete question: ${err.message}`);
      }
    }
  };

  const handleGenerateQuestions = async () => {
    if (notes.length === 0) {
      alert('Please add some notes first so the AI can generate relevant questions.');
      return;
    }

    // Check for API key selection if needed
    if (window.aistudio?.hasSelectedApiKey) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey && window.aistudio.openSelectKey) {
        await window.aistudio.openSelectKey();
        return; // Wait for user to select key and try again
      }
    }

    setLoading(true);
    try {
      const combinedNotes = notes.map(n => n.content).join('\n\n');
      const aiQuestions = await generateExamQuestions(combinedNotes);
      
      alert(`AI Generated Questions:\n\n${aiQuestions}`);
    } catch (err: any) {
      console.error('Generate Questions error:', err);
      alert(`Failed to generate questions: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {studyMode && questions.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-900/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-4xl h-full max-h-[80vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-stone-100 flex items-center justify-between bg-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-stone-900">Study Mode</h2>
                    <p className="text-sm text-stone-400">Question {currentQuestionIndex + 1} of {questions.length}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setStudyMode(false)}
                  className="p-3 hover:bg-stone-100 rounded-2xl transition-colors text-stone-400 hover:text-stone-900"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-grow flex items-center justify-center p-8 md:p-16 text-center">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="max-w-2xl"
                >
                  <p className="text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
                    {questions[currentQuestionIndex].question}
                  </p>
                </motion.div>
              </div>

              <div className="p-8 border-t border-stone-100 bg-stone-50/50 flex items-center justify-between">
                <button 
                  onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 rounded-2xl font-bold text-stone-600 hover:bg-stone-50 disabled:opacity-30 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>
                <div className="flex gap-2">
                  {questions.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all ${
                        i === currentQuestionIndex ? 'w-8 bg-emerald-600' : 'w-2 bg-stone-200'
                      }`}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  disabled={currentQuestionIndex === questions.length - 1}
                  className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 disabled:opacity-30 transition-all shadow-lg shadow-emerald-100"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-stone-900 tracking-tight">Question Bank</h2>
          <p className="text-stone-500 text-sm mt-1">Practice and master key concepts for {subject}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setCurrentQuestionIndex(0);
              setStudyMode(true);
            }}
            disabled={questions.length === 0}
            className="bg-white border border-stone-200 hover:border-emerald-200 hover:bg-emerald-50 text-stone-700 px-5 py-2.5 rounded-2xl transition-all flex items-center gap-2 shadow-sm font-bold disabled:opacity-50 active:scale-95"
          >
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            Study Mode
          </button>
          <button
            onClick={handleGenerateQuestions}
            disabled={loading || notes.length === 0}
            className="bg-stone-50 hover:bg-stone-100 text-stone-700 px-5 py-2.5 rounded-2xl transition-all flex items-center gap-2 font-bold disabled:opacity-50 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            AI Generate
          </button>
          <button
            onClick={() => setIsAdding(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-2xl transition-all flex items-center gap-2 shadow-lg shadow-emerald-100 font-bold active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Question
          </button>
        </div>
      </div>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2rem] border-2 border-emerald-100 shadow-xl space-y-6"
        >
          <textarea
            placeholder="Enter your study question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="w-full h-32 outline-none resize-none text-stone-600 text-lg leading-relaxed bg-stone-50/30 p-4 rounded-2xl"
          />
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="px-6 py-2.5 text-stone-500 hover:text-stone-700 font-bold">Cancel</button>
            <button 
              onClick={handleAdd}
              disabled={loading}
              className="bg-emerald-600 text-white px-8 py-2.5 rounded-2xl hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2 font-bold shadow-lg shadow-emerald-100 transition-all active:scale-95"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Save Question
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {questions.map(q => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={q.id} 
              className="group bg-white p-6 rounded-[2rem] border border-stone-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all flex items-start gap-6 relative"
            >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 transition-all shadow-sm">
              <HelpCircle className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-grow pr-12">
              <p className="text-xl font-bold text-stone-900 leading-tight group-hover:text-emerald-700 transition-colors">{q.question}</p>
              <p className="text-[10px] text-stone-400 mt-2 font-medium uppercase tracking-widest">
                Added on: {q.createdAt?.toDate ? q.createdAt.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Just now'}
              </p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(q.id);
              }}
              className="absolute top-8 right-8 p-3 text-stone-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
              title="Delete Question"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
        </AnimatePresence>
        {questions.length === 0 && !isAdding && (
          <div className="text-center py-12 bg-stone-50 rounded-2xl border-2 border-dashed border-stone-200">
            <p className="text-stone-500">No questions yet. Keep track of what you need to study!</p>
          </div>
        )}
      </div>
    </div>
  );
}
