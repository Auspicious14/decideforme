export type Intent = "email" | "assignment" | "instruction" | "message";

export interface DoNowTask {
  task: string;
  reason: string;
  deadline: string | null;
}

export interface DoNextTask {
  task: string;
  reason: string;
  deadline: string | null;
}

export interface NeedsClarification {
  question: string;
  whyItMatters: string;
}

export interface DecisionPlan {
  intent: Intent;
  doNow: DoNowTask[];
  doNext: DoNextTask[];
  needsClarification: NeedsClarification[];
}
