
import { GoogleGenAI, Type } from "@google/genai";
import { Puzzle, Category } from "../types";

// Fix: Initializing GoogleGenAI with named parameter apiKey as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const FALLBACK_PUZZLES: Puzzle[] = [
  {
    id: 'f1',
    type: 'MULTIPLE_CHOICE',
    category: 'Logic',
    author: 'LogicMaster',
    authorAvatar: 'https://ui-avatars.com/api/?name=LM',
    question: "A man is looking at a photograph. His friend asks, 'Who is it?' The man replies, 'Brothers and sisters, I have none. But that man's father is my father's son.' Who is in the photograph?",
    options: ['His Son', 'His Father', 'Himself', 'His Grandfather'],
    answer: 'His Son',
    explanation: "If he has no siblings, 'my father's son' must be himself. So the man in the photo's father is 'himself', meaning the photo is of his son.",
    difficulty: 'Medium',
    imageUrl: 'https://picsum.photos/seed/logic1/800/800',
    likes: 1240,
    shares: 450,
    commentsCount: 89,
    timePosted: 'Featured'
  },
  {
    id: 'f2',
    type: 'FREE_TEXT',
    category: 'Math',
    author: 'NumberCrunch',
    authorAvatar: 'https://ui-avatars.com/api/?name=NC',
    question: "What 3 positive numbers give the same result when multiplied and added together?",
    answer: "1, 2, 3",
    explanation: "1 + 2 + 3 = 6, and 1 * 2 * 3 = 6.",
    difficulty: 'Easy',
    imageUrl: 'https://picsum.photos/seed/math1/800/800',
    likes: 890,
    shares: 120,
    commentsCount: 34,
    timePosted: 'Trending'
  }
];

const puzzleSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      type: { type: Type.STRING, description: "Format: MULTIPLE_CHOICE, FREE_TEXT, or VISUAL" },
      category: { type: Type.STRING, description: "Category: Math, Logic, Business, Words, Patterns, Space" },
      author: { type: Type.STRING, description: "A realistic human name" },
      question: { type: Type.STRING, description: "The puzzle text." },
      options: { type: Type.ARRAY, items: { type: Type.STRING } },
      answer: { type: Type.STRING },
      explanation: { type: Type.STRING },
      difficulty: { type: Type.STRING },
      visualDescription: { type: Type.STRING }
    },
    required: ["type", "category", "author", "question", "answer", "explanation", "difficulty"]
  }
};

export const fetchNewPuzzles = async (count: number = 3): Promise<Puzzle[]> => {
  try {
    if (!process.env.API_KEY) return FALLBACK_PUZZLES;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} brain-teasing puzzles. Categories: Math, Logic, Business, Words, Patterns, Space.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: puzzleSchema
      }
    });

    const data = JSON.parse(response.text || "[]");
    const processed = data.map((item: any) => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      authorAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(item.author)}&background=random`,
      likes: Math.floor(Math.random() * 500) + 50,
      shares: Math.floor(Math.random() * 100),
      commentsCount: Math.floor(Math.random() * 50),
      timePosted: "Just Now",
      imageUrl: `https://picsum.photos/seed/${Math.random()}/800/800`
    }));

    return [...FALLBACK_PUZZLES, ...processed];
  } catch (error) {
    console.error("Error fetching puzzles:", error);
    return FALLBACK_PUZZLES;
  }
};
