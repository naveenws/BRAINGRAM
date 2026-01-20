
export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Genius';
export type Category = 'Math' | 'Logic' | 'Business' | 'Words' | 'Patterns' | 'Space';
export type PuzzleType = 'MULTIPLE_CHOICE' | 'FREE_TEXT' | 'VISUAL';

export interface Puzzle {
  id: string;
  type: PuzzleType;
  category: Category;
  author: string;
  authorAvatar: string;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: Difficulty;
  imageUrl: string;
  likes: number;
  shares: number;
  commentsCount: number;
  timePosted: string;
  visualDescription?: string;
}

export interface UserStats {
  streakPoints: number;
  points: number;
  solvedCount: number;
}
