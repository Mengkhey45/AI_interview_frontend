// User & Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'recruiter' | 'interviewer' | 'admin' | 'candidate';
  company?: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Job Types
export interface Job {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  skills: string[];
  interviewRubric: InterviewRubric;
  status: 'draft' | 'published' | 'closed';
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterviewRubric {
  id: string;
  name: string;
  totalScore: number;
  categories: RubricCategory[];
}

export interface RubricCategory {
  id: string;
  name: string;
  weight: number;
  maxScore: number;
  criteria: string[];
}

// Candidate Types
export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  appliedAt: Date;
  status: 'new' | 'screening' | 'interviewing' | 'offered' | 'rejected' | 'hired';
  jobId: string;
  notes?: string;
  score?: number;
}

// Interview Types
export interface Interview {
  id: string;
  jobId: string;
  candidateId: string;
  interviewerId: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  type: 'ai' | 'human' | 'hybrid';
  questions: InterviewQuestion[];
  transcript?: string;
  recordingUrl?: string;
}

export interface InterviewQuestion {
  id: string;
  text: string;
  order: number;
  category: string;
  expectedDuration: number; // in seconds
  isAiGenerated: boolean;
}

export interface InterviewAnswer {
  questionId: string;
  text: string;
  audioUrl?: string;
  videoUrl?: string;
  duration: number;
  aiScore?: number;
  aiSummary?: string;
}

// Evaluation Types
export interface EvaluationReport {
  id: string;
  interviewId: string;
  candidateId: string;
  jobId: string;
  overallScore: number;
  recommendations: string;
  strengths: string[];
  weaknesses: string[];
  aiConfidenceScore: number;
  skillAnalysis: SkillAnalysis[];
  transcript: string;
  generatedAt: Date;
}

export interface SkillAnalysis {
  skill: string;
  proficiency: number; // 0-100
  evidence: string[];
  required: boolean;
}

// Analytics Types
export interface Analytics {
  totalInterviews: number;
  completionRate: number;
  averageScore: number;
  topSkills: { skill: string; count: number }[];
  timeToHire: number; // in days
  interviewsByStatus: Record<string, number>;
  aiConfidenceAverage: number;
}

// Team Types
export interface TeamMember {
  id: string;
  userId: string;
  role: 'recruiter' | 'interviewer' | 'admin';
  permissions: Permission[];
  inviteStatus: 'pending' | 'accepted' | 'rejected';
  joinedAt?: Date;
}

export interface Permission {
  resource: string;
  actions: string[];
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'interview' | 'candidate' | 'system' | 'alert';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// Dashboard Types
export interface DashboardStats {
  activeInterviews: number;
  pendingEvaluations: number;
  newCandidates: number;
  hiredThisMonth: number;
  averageScore: number;
  completionRate: number;
}

// Settings Types
export interface CompanySettings {
  name: string;
  logo?: string;
  theme: 'light' | 'dark' | 'auto';
  aiConfig: AIConfiguration;
  notificationPreferences: NotificationPreferences;
}

export interface AIConfiguration {
  model: string;
  followUpQuestions: boolean;
  realTimeTranscription: boolean;
  confidenceThreshold: number;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  interviewReminders: boolean;
  candidateUpdates: boolean;
  weeklyReports: boolean;
}
