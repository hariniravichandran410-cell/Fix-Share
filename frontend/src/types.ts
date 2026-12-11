export type LanguageCode = "en" | "ta" | "hi" | "es";

export type ViewName = "home" | "detail" | "post" | "help" | "profile" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "Member" | "Admin";
  blocked: boolean;
  reportsCount: number;
  joinedAt: string;
}

export interface FeedbackVote {
  didWork: boolean;
  note: string;
}

export interface TranslatedSolution {
  title: string;
  description: string;
  steps: string[];
}

export interface Solution {
  id: string;
  category: string;
  subcategory: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  title: string;
  description: string;
  steps: string[];
  tags: string[];
  workedCount: number;
  notWorkedCount: number;
  userVotes: Record<string, FeedbackVote>;
  translations: Partial<Record<Exclude<LanguageCode, "en">, TranslatedSolution>>;
}

export interface EmailNotification {
  id: string;
  recipientId: string;
  recipientEmail: string;
  subject: string;
  body: string;
  sentAt: string;
}

export interface ReportItem {
  id: string;
  solutionId: string;
  reason: string;
  reporter: string;
}
