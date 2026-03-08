import { Note } from "../types";

export async function askTutor(question: string, notes: Note[], subject: string) {
  try {
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, notes, subject }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to get response from tutor");
    }
    
    const data = await response.json();
    return data.text;
  } catch (error: any) {
    console.error("Tutor Error:", error);
    throw error;
  }
}

export async function summarizeNote(noteContent: string) {
  try {
    const response = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: noteContent }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to summarize note");
    }
    
    const data = await response.json();
    return data.text;
  } catch (error: any) {
    console.error("Summarize Error:", error);
    throw error;
  }
}

export async function generateExamQuestions(noteContent: string) {
  try {
    const response = await fetch("/api/generate-questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: noteContent }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to generate questions");
    }
    
    const data = await response.json();
    return data.text;
  } catch (error: any) {
    console.error("Generate Questions Error:", error);
    throw error;
  }
}
