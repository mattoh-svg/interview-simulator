export type QuestionType = 'behavioral' | 'open-ended-case' | 'situational';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type AnswerMode = 'free-form' | 'multiple-choice';
export type ScoreLabel = 'Exceptional' | 'Strong' | 'Good' | 'Needs Improvement' | 'Poor';

// ── Profile ─────────────────────────────────────────────────────────────────

export interface UserProfile {
  name: string;
  currentRole: string;
  industry: string;
  yearsOfExperience: number;
  targetRole: string;
  targetCompany: string;
  keySkills: string[];
  careerGoals: string;
  createdAt: string;
  updatedAt: string;
}

// ── Session config ───────────────────────────────────────────────────────────

export interface SessionConfig {
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription: string;
  jobDescriptionSource: 'text' | 'url' | 'none';
}

// ── Question ─────────────────────────────────────────────────────────────────

export interface GeneratedQuestion {
  id: string;
  text: string;
  category: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  multipleChoiceOptions: string[];
  tips: string[];
}

// ── Answer ───────────────────────────────────────────────────────────────────

export interface SubmittedAnswer {
  questionId: string;
  mode: AnswerMode;
  text: string;
  selectedOptionIndex?: number;
  submittedAt: string;
}

// ── Feedback ─────────────────────────────────────────────────────────────────

export interface STARComponentAnalysis {
  present: boolean;
  quality: number;
  feedback: string;
}

export interface STARAnalysis {
  situation: STARComponentAnalysis;
  task: STARComponentAnalysis;
  action: STARComponentAnalysis;
  result: STARComponentAnalysis;
}

export interface QuestionFeedback {
  questionId: string;
  overallScore: number;
  scoreLabel: ScoreLabel;
  strengths: string[];
  improvements: string[];
  starAnalysis: STARAnalysis | null;
  detailedFeedback: string;
  sampleAnswer: string;
  generatedAt: string;
}

// ── Session ──────────────────────────────────────────────────────────────────

export interface SessionEntry {
  question: GeneratedQuestion;
  answer: SubmittedAnswer;
  feedback: QuestionFeedback;
}

export interface InterviewSession {
  id: string;
  config: SessionConfig;
  userProfileSnapshot: UserProfile;
  entries: SessionEntry[];
  currentQuestionIndex: number;
  status: 'active' | 'completed';
  startedAt: string;
  completedAt?: string;
}

// ── API contracts ─────────────────────────────────────────────────────────────

export interface GenerateQuestionRequest {
  userProfile: UserProfile;
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription: string;
  previousQuestions: string[];
}

export interface GenerateQuestionResponse {
  question: string;
  multipleChoiceOptions: string[];
  category: string;
  tips: string[];
}

export interface AnalyzeAnswerRequest {
  question: GeneratedQuestion;
  answer: SubmittedAnswer;
  questionType: QuestionType;
  userProfile: UserProfile;
}

export interface FeedbackStreamChunk {
  type: 'delta' | 'done' | 'error';
  text?: string;
  error?: string;
}
