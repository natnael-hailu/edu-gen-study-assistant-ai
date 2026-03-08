import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Gemini API Initialization
  const getAI = () => {
    // Use provided key as fallback if environment variable is missing
    const apiKey = process.env.GEMINI_API_KEY || "AIzaSyAfqpdZPD3hJjBc4x7PYLZaVFzPiBAJqEw";
    return new GoogleGenAI({ apiKey });
  };

  // API Routes
  app.post("/api/tutor", async (req, res) => {
    try {
      const { question, notes, subject } = req.body;
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a helpful university tutor for ${subject}.
Use the following notes to answer the student's question. If the notes don't contain the answer, use your general knowledge but prioritize the context from the notes.

Notes:
${notes.map((n: any) => `Title: ${n.title}\nContent: ${n.content}`).join('\n\n')}

Question:
${question}`,
      });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Tutor Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/summarize", async (req, res) => {
    try {
      const { content } = req.body;
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Please provide a concise summary of the following study notes:
        
        ${content}`,
      });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Summarize Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/generate-questions", async (req, res) => {
    try {
      const { content } = req.body;
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on the following study notes, generate 5 challenging exam-style questions (with brief answers) to help the student test their knowledge.
        
        Notes:
        ${content}`,
      });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Generate Questions Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
