import { create } from 'zustand';
import { Interview, InterviewQuestion } from '../types';
import { mockInterviews } from '../mocks/mockData';

interface InterviewStoreState {
  interviews: Interview[];
  selectedInterview: Interview | null;
  isLoading: boolean;
  error: string | null;

  fetchInterviews: () => Promise<void>;
  getInterviewById: (id: string) => Interview | undefined;
  createInterview: (interview: Omit<Interview, 'id'>) => Promise<Interview>;
  updateInterview: (id: string, interview: Partial<Interview>) => Promise<Interview>;
  deleteInterview: (id: string) => Promise<void>;
  selectInterview: (interview: Interview | null) => void;
  startInterview: (id: string) => Promise<void>;
  completeInterview: (id: string) => Promise<void>;
  addQuestion: (interviewId: string, question: InterviewQuestion) => Promise<void>;
  updateTranscript: (id: string, transcript: string) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useInterviewStore = create<InterviewStoreState>((set, get) => ({
  interviews: [],
  selectedInterview: null,
  isLoading: false,
  error: null,

  fetchInterviews: async () => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set({ interviews: mockInterviews, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch interviews';
      set({ error: message, isLoading: false });
    }
  },

  getInterviewById: (id: string) => {
    return get().interviews.find((i) => i.id === id);
  },

  createInterview: async (interviewData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newInterview: Interview = {
        ...interviewData,
        id: `interview-${Date.now()}`,
      };
      set((state) => ({
        interviews: [...state.interviews, newInterview],
        isLoading: false,
      }));
      return newInterview;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create interview';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateInterview: async (id: string, interviewData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updated: Interview = {
        ...get().interviews.find((i) => i.id === id)!,
        ...interviewData,
      };
      set((state) => ({
        interviews: state.interviews.map((i) => (i.id === id ? updated : i)),
        isLoading: false,
      }));
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update interview';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  deleteInterview: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        interviews: state.interviews.filter((i) => i.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete interview';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  selectInterview: (interview) => {
    set({ selectedInterview: interview });
  },

  startInterview: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        interviews: state.interviews.map((i) =>
          i.id === id ? { ...i, status: 'in-progress' as const } : i,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to start interview';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  completeInterview: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        interviews: state.interviews.map((i) =>
          i.id === id
            ? { ...i, status: 'completed' as const, endTime: new Date() }
            : i,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to complete interview';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  addQuestion: async (interviewId: string, question) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      set((state) => ({
        interviews: state.interviews.map((i) =>
          i.id === interviewId
            ? { ...i, questions: [...i.questions, question] }
            : i,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to add question';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateTranscript: async (id: string, transcript: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      set((state) => ({
        interviews: state.interviews.map((i) =>
          i.id === id ? { ...i, transcript } : i,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update transcript';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  setError: (error) => {
    set({ error });
  },
}));
