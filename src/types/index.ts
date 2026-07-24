export type WorkTypeId =
  | "builder"
  | "detective"
  | "creator"
  | "collaborator"
  | "explorer"
  | "strategist";

export type ScoreMap = Record<WorkTypeId, number>;

export interface AnswerOption {
  id: string;
  label: string;
  /** points contributed to each WorkDNA type by picking this answer */
  scores: Partial<ScoreMap>;
}

export interface Question {
  id: number;
  prompt: string;
  helper?: string;
  options: AnswerOption[];
}

export interface WorkType {
  id: WorkTypeId;
  name: string;
  emoji: string;
  tagline: string;
  color: string; // brand hex
  colorSoft: string; // soft/background hex
  description: string;
  strengths: string[];
  growthAreas: string[];
  aiTips: string[];
  idealTeammates: WorkTypeId[];
  funEnding: string;
}

export type AppPhase =
  | "landing"
  | "intro"
  | "quiz"
  | "loading"
  | "result";

export interface QuizAnswer {
  questionId: number;
  optionId: string;
}
