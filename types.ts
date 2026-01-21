
export enum Difficulty {
  KNOW = 'Biết',
  UNDERSTAND = 'Hiểu',
  APPLY = 'Vận dụng'
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'Nhiều lựa chọn',
  TRUE_FALSE = 'Đúng sai',
  MATCHING = 'Nối cột',
  FILL_BLANKS = 'Điền khuyết',
  ESSAY = 'Tự luận'
}

export interface Option {
  label: string;
  text: string;
}

export interface MCSubQuestion {
  questionText: string;
  options: Option[];
}

export interface MatchingPair {
  colA: string;
  colB: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  level: Difficulty;
  content: string;
  grade: number;
  points: number;
  // For MC
  subQuestions?: MCSubQuestion[];
  // For True/False
  statements?: string[];
  // For Matching
  pairs?: MatchingPair[];
  // For Fill Blanks
  blanksCount?: number;
  wordChoices?: string[];
}

export interface ExamConfig {
  schoolName: string;
  examTitle: string;
  subject: string;
  grade: number;
  timeLimit: string;
  academicYear: string;
}
