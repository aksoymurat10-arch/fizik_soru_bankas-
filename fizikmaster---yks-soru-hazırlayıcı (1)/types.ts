
export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  OPEN_ENDED = 'OPEN_ENDED',
}

export enum Difficulty {
  EASY = 'Kolay',
  MEDIUM = 'Orta',
  HARD = 'Zor',
}

export enum GradeLevel {
  G9 = '9. Sınıf',
  G10 = '10. Sınıf',
  G11 = '11. Sınıf',
  G12 = '12. Sınıf (YKS)',
}

export interface Source {
  title: string;
  uri: string;
}

export interface QuestionData {
  questionText: string;
  options?: string[]; // Only for Multiple Choice
  correctAnswer: string; // The text of the correct answer
  correctOptionIndex?: number; // 0-4 for MC
  explanation: string;
  topic: string;
  sources?: Source[];
}

export interface GenerationConfig {
  topic: string;
  subTopic?: string;
  difficulty: Difficulty;
  type: QuestionType;
  grade: GradeLevel;
}
