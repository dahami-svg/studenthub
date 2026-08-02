import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing in environment variables.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 1. AI Note Summarizer & Quiz Generator
app.post("/api/gemini/summarize-note", async (req, res) => {
  try {
    const { title, content, course } = req.body;
    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback mock answer if no key
      return res.json({
        summary: `Summary for "${title}": This document covers core concepts in ${course || "the subject"}, outlining key definitions and operational procedures.`,
        keyTakeaways: [
          "Understand the primary definitions and theoretical foundation.",
          "Identify step-by-step algorithms and analytical workflows.",
          "Review key formulas and common edge-case scenarios."
        ],
        quizQuestions: [
          {
            id: "q-fallback-1",
            question: `What is the main subject focus of ${title}?`,
            options: [course || "Core Subject", "General History", "Art & Design", "Literature"],
            answerIndex: 0,
            explanation: "The note covers subject-specific academic principles."
          }
        ]
      });
    }

    const prompt = `Analyze the following academic study note titled "${title || 'Untitled'}" for course "${course || 'General'}".
Content:
${content.slice(0, 4000)}

Provide a concise executive summary, 3-4 bullet key takeaways, and 2 multiple-choice quiz questions with explanations for student self-testing.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A high-level 2-3 sentence summary." },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 4 key takeaways or core facts."
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  answerIndex: { type: Type.INTEGER, description: "0-based index of the correct option." },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "options", "answerIndex", "explanation"]
              }
            }
          },
          required: ["summary", "keyTakeaways", "quizQuestions"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI");
    }

    const parsed = JSON.parse(resultText);
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error in summarize-note:", error);
    return res.status(500).json({
      error: "Failed to generate AI summary",
      details: error.message || String(error)
    });
  }
});

// 2. AI Tutor Chat
app.post("/api/gemini/ai-tutor", async (req, res) => {
  try {
    const { question, history, course } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        reply: `Here is a helpful explanation regarding "${question}": In academic study, breaking down the problem into fundamental principles helps. Ensure you check definitions, step-by-step logic, and practice with examples.`,
        codeSnippet: question.toLowerCase().includes("code") || question.toLowerCase().includes("python") ? {
          language: "python",
          code: "# Example Python implementation\ndef solve():\n    return 'Step-by-step solution'"
        } : undefined
      });
    }

    const systemInstruction = `You are StudyHub AI, a world-class academic peer tutor and professor assistant.
Your goal is to help college students excel in courses like Computer Science, Biology, Calculus, Physics, Economics, and Humanities.
Provide clear, encouraging, mathematically accurate, and well-structured markdown answers.
If code or mathematical equations are helpful, format them cleanly using markdown codeblocks or LaTeX formulas.`;

    const chatHistory = (history || []).map((h: any) => ({
      role: h.isAi ? "model" : "user",
      parts: [{ text: h.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        ...chatHistory,
        { role: "user", parts: [{ text: `[Course Context: ${course || 'General Academic'}] ${question}` }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    return res.json({
      reply: response.text || "I'm sorry, I couldn't generate a response."
    });
  } catch (error: any) {
    console.error("Error in ai-tutor:", error);
    return res.status(500).json({
      error: "Failed to query AI Tutor",
      details: error.message || String(error)
    });
  }
});

// 3. AI Flashcard Deck Generator
app.post("/api/gemini/generate-flashcards", async (req, res) => {
  try {
    const { topic, course, count = 5 } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        cards: [
          { id: "fc-1", front: `What is the primary concept of ${topic}?`, back: `The core principle involves systematic study of ${topic} fundamentals.` },
          { id: "fc-2", front: `Why is ${topic} important in ${course || 'this field'}?`, back: "It serves as a foundation for advanced application and problem solving." }
        ]
      });
    }

    const prompt = `Create ${count} flashcards for studying the topic "${topic}" in course "${course || 'Academic Subject'}".
Each card must have a concise front question/prompt and a clear, accurate back answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  front: { type: Type.STRING },
                  back: { type: Type.STRING }
                },
                required: ["front", "back"]
              }
            }
          },
          required: ["cards"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error in generate-flashcards:", error);
    return res.status(500).json({
      error: "Failed to generate flashcards",
      details: error.message || String(error)
    });
  }
});

// ----------------------------------------------------
// VITE / STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StudyHub server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
