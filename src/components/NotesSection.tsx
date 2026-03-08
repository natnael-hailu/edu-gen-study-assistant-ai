import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Note, Subject } from '../types';
import { Plus, Trash2, Edit3, Save, X, FileUp, Sparkles, Loader2, Maximize2, BookOpen, ArrowRight } from 'lucide-react';
import { extractTextFromPDF } from '../lib/pdf';
import { summarizeNote } from '../services/geminiService';
import { storage } from '../services/storageService';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

interface NotesSectionProps {
  subject: Subject;
  notes: Note[];
  onNotesChange: () => void;
}

export default function NotesSection({ subject, notes, onNotesChange }: NotesSectionProps) {
  const { user } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [readingNote, setReadingNote] = useState<Note | null>(null);

  const handleAdd = async () => {
    if (!user || !title || !content) return;
    setLoading(true);
    try {
      await storage.saveNote({
        userId: user.uid,
        subject,
        title,
        content
      });
      onNotesChange();
      setTitle('');
      setContent('');
      setIsAdding(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!title || !content || !user) return;
    setLoading(true);
    try {
      await storage.updateNote(user.uid, id, { title, content });
      onNotesChange();
      setEditingId(null);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (confirm('Are you sure you want to delete this note?')) {
      try {
        await storage.deleteNote(user.uid, id);
        onNotesChange();
      } catch (err: any) {
        console.error('Delete error:', err);
        alert(`Failed to delete note: ${err.message}`);
      }
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setLoading(true);
    try {
      const text = await extractTextFromPDF(file);
      const newTitle = file.name.replace('.pdf', '');
      
      // Auto-save the note for better UX
      await storage.saveNote({
        userId: user.uid,
        subject,
        title: newTitle,
        content: text
      });
      
      onNotesChange();
      alert('PDF content extracted and saved as a new note!');
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
      // Reset input so the same file can be uploaded again if needed
      e.target.value = '';
    }
  };

  const handleSummarize = async (note: Note) => {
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
      const summary = await summarizeNote(note.content);
      alert(`Summary:\n\n${summary}`);
    } catch (err: any) {
      console.error('Summarize error:', err);
      alert(`Failed to generate summary: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {readingNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-900/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="bg-white w-full h-full flex flex-col"
            >
              <div className="px-8 py-6 border-b border-stone-100 flex items-center justify-between bg-white sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-stone-900 tracking-tight">{readingNote.title}</h2>
                    <p className="text-sm text-stone-400 font-medium uppercase tracking-widest">Reader Mode • {readingNote.content.split(' ').length} words</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleSummarize(readingNote)}
                    className="flex items-center gap-2 px-6 py-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold hover:bg-emerald-100 transition-all active:scale-95"
                  >
                    <Sparkles className="w-5 h-5" />
                    AI Summary
                  </button>
                  <button 
                    onClick={() => setReadingNote(null)}
                    className="p-4 hover:bg-stone-100 rounded-3xl transition-all text-stone-400 hover:text-stone-900 active:scale-90"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto bg-stone-50/50">
                <div className="max-w-4xl mx-auto py-16 px-8">
                  <div className="text-stone-800 whitespace-pre-wrap leading-relaxed font-mono text-lg md:text-xl bg-white p-12 md:p-20 rounded-[3rem] shadow-xl border border-stone-100">
                    {readingNote.content}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-stone-900 tracking-tight">Study Notes</h2>
          <p className="text-stone-500 text-sm mt-1">Your personal knowledge base for {subject}</p>
        </div>
        <div className="flex gap-3">
          <label className="cursor-pointer bg-white border border-stone-200 hover:border-emerald-200 hover:bg-emerald-50 text-stone-700 px-5 py-2.5 rounded-2xl transition-all flex items-center gap-2 shadow-sm font-bold active:scale-95">
            <FileUp className="w-4 h-4 text-emerald-600" />
            Upload PDF
            <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
          </label>
          <button
            onClick={() => setIsAdding(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-2xl transition-all flex items-center gap-2 shadow-lg shadow-emerald-100 font-bold active:scale-95"
          >
            <Plus className="w-4 h-4" />
            New Note
          </button>
        </div>
      </div>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2rem] border-2 border-emerald-100 shadow-xl space-y-6"
        >
          <input
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-2xl font-bold outline-none border-b-2 border-stone-50 focus:border-emerald-500 pb-3 transition-colors"
          />
          <textarea
            placeholder="Start typing your notes..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-48 outline-none resize-none text-stone-600 text-lg leading-relaxed bg-stone-50/30 p-4 rounded-2xl font-mono"
          />
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="px-6 py-2.5 text-stone-500 hover:text-stone-700 font-bold">Cancel</button>
            <button 
              onClick={handleAdd}
              disabled={loading}
              className="bg-emerald-600 text-white px-8 py-2.5 rounded-2xl hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2 font-bold shadow-lg shadow-emerald-100 transition-all active:scale-95"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Save Note
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {notes.map(note => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={note.id} 
              className="group bg-white rounded-[2.5rem] border border-stone-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all overflow-hidden flex flex-col"
            >
            {editingId === note.id ? (
              <div className="p-8 space-y-6">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-2xl font-bold outline-none border-b-2 border-stone-50 focus:border-emerald-500 pb-2"
                />
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full h-64 outline-none resize-none text-stone-600 leading-relaxed bg-stone-50/30 p-6 rounded-3xl font-mono"
                />
                <div className="flex justify-end gap-3">
                  <button onClick={() => setEditingId(null)} className="px-6 py-2 text-stone-500 hover:text-stone-700 font-bold">Cancel</button>
                  <button onClick={() => handleUpdate(note.id)} className="bg-emerald-600 text-white px-8 py-2 rounded-2xl hover:bg-emerald-700 font-bold shadow-lg shadow-emerald-100">Save Changes</button>
                </div>
              </div>
            ) : (
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-grow pr-4">
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">{note.title}</h3>
                    <p className="text-[10px] text-stone-400 mt-1 font-medium uppercase tracking-wider">
                      {note.updatedAt?.toDate ? note.updatedAt.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Just now'}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => setReadingNote(note)}
                      className="p-2.5 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all active:scale-90"
                      title="Read Full Screen"
                    >
                      <Maximize2 className="w-4.5 h-4.5" />
                    </button>
                    <button 
                      onClick={() => {
                        setEditingId(note.id);
                        setTitle(note.title);
                        setContent(note.content);
                      }}
                      className="p-2.5 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all active:scale-90"
                      title="Edit Note"
                    >
                      <Edit3 className="w-4.5 h-4.5" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      className="p-2.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all active:scale-90"
                      title="Delete Note"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
                <div className="text-stone-600 line-clamp-2 whitespace-pre-wrap leading-relaxed flex-grow mb-4 font-mono text-xs bg-stone-50/50 p-3 rounded-xl border border-stone-100">
                  {note.content}
                </div>
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => setReadingNote(note)}
                    className="text-emerald-600 font-bold text-xs hover:underline flex items-center gap-1.5"
                  >
                    Open Full Reader <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => handleSummarize(note)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 text-stone-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg text-[10px] font-bold transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Summary
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
        </AnimatePresence>
        {notes.length === 0 && !isAdding && (
          <div className="text-center py-12 bg-stone-50 rounded-2xl border-2 border-dashed border-stone-200">
            <p className="text-stone-500">No notes yet. Start by creating one!</p>
          </div>
        )}
      </div>
    </div>
  );
}
