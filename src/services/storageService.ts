import { Note, Question, Subject } from '../types';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  serverTimestamp,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export const storage = {
  getNotes: async (userId: string, subject: Subject): Promise<Note[]> => {
    const notesRef = collection(db, 'users', userId, 'notes');
    const q = query(
      notesRef, 
      where('subject', '==', subject)
    );
    const querySnapshot = await getDocs(q);
    const notes = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Note[];
    
    // Sort client-side to avoid requiring a composite index
    return notes.sort((a, b) => {
      const timeA = a.updatedAt?.seconds || 0;
      const timeB = b.updatedAt?.seconds || 0;
      return timeB - timeA;
    });
  },

  saveNote: async (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note> => {
    const notesRef = collection(db, 'users', note.userId, 'notes');
    const docRef = await addDoc(notesRef, {
      ...note,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return {
      id: docRef.id,
      ...note,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    } as Note;
  },

  updateNote: async (userId: string, id: string, updates: Partial<Note>) => {
    const noteRef = doc(db, 'users', userId, 'notes', id);
    await updateDoc(noteRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  },

  deleteNote: async (userId: string, id: string) => {
    const noteRef = doc(db, 'users', userId, 'notes', id);
    await deleteDoc(noteRef);
  },

  getQuestions: async (userId: string, subject: Subject): Promise<Question[]> => {
    const questionsRef = collection(db, 'users', userId, 'questions');
    const q = query(
      questionsRef, 
      where('subject', '==', subject)
    );
    const querySnapshot = await getDocs(q);
    const questions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Question[];

    // Sort client-side
    return questions.sort((a, b) => {
      const timeA = a.createdAt?.seconds || 0;
      const timeB = b.createdAt?.seconds || 0;
      return timeB - timeA;
    });
  },

  saveQuestion: async (question: Omit<Question, 'id' | 'createdAt'>): Promise<Question> => {
    const questionsRef = collection(db, 'users', question.userId, 'questions');
    const docRef = await addDoc(questionsRef, {
      ...question,
      createdAt: serverTimestamp()
    });
    return {
      id: docRef.id,
      ...question,
      createdAt: Timestamp.now()
    } as Question;
  },

  deleteQuestion: async (userId: string, id: string) => {
    const questionRef = doc(db, 'users', userId, 'questions', id);
    await deleteDoc(questionRef);
  }
};
