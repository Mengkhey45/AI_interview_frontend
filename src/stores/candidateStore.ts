import { create } from 'zustand';
import { Candidate } from '../types';
import { mockCandidates } from '../mocks/mockData';

interface CandidateStoreState {
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  isLoading: boolean;
  error: string | null;
  filterJobId: string | null;

  fetchCandidates: (jobId?: string) => Promise<void>;
  getCandidateById: (id: string) => Candidate | undefined;
  createCandidate: (candidate: Omit<Candidate, 'id'>) => Promise<Candidate>;
  updateCandidate: (id: string, candidate: Partial<Candidate>) => Promise<Candidate>;
  deleteCandidate: (id: string) => Promise<void>;
  selectCandidate: (candidate: Candidate | null) => void;
  updateCandidateStatus: (id: string, status: Candidate['status']) => Promise<void>;
  addNote: (id: string, note: string) => Promise<void>;
  setFilterJobId: (jobId: string | null) => void;
  setError: (error: string | null) => void;
}

export const useCandidateStore = create<CandidateStoreState>((set, get) => ({
  candidates: [],
  selectedCandidate: null,
  isLoading: false,
  error: null,
  filterJobId: null,

  fetchCandidates: async (jobId?: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const filtered = jobId
        ? mockCandidates.filter((c) => c.jobId === jobId)
        : mockCandidates;
      set({ candidates: filtered, filterJobId: jobId || null, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch candidates';
      set({ error: message, isLoading: false });
    }
  },

  getCandidateById: (id: string) => {
    return get().candidates.find((c) => c.id === id);
  },

  createCandidate: async (candidateData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newCandidate: Candidate = {
        ...candidateData,
        id: `cand-${Date.now()}`,
        appliedAt: new Date(),
      };
      set((state) => ({
        candidates: [...state.candidates, newCandidate],
        isLoading: false,
      }));
      return newCandidate;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create candidate';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateCandidate: async (id: string, candidateData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updated: Candidate = {
        ...get().candidates.find((c) => c.id === id)!,
        ...candidateData,
      };
      set((state) => ({
        candidates: state.candidates.map((c) => (c.id === id ? updated : c)),
        isLoading: false,
      }));
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update candidate';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  deleteCandidate: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        candidates: state.candidates.filter((c) => c.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete candidate';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  selectCandidate: (candidate) => {
    set({ selectedCandidate: candidate });
  },

  updateCandidateStatus: async (id: string, status) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        candidates: state.candidates.map((c) =>
          c.id === id ? { ...c, status } : c,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update status';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  addNote: async (id: string, note: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      set((state) => ({
        candidates: state.candidates.map((c) =>
          c.id === id
            ? { ...c, notes: `${c.notes || ''}\n${note}`.trim() }
            : c,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to add note';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  setFilterJobId: (jobId) => {
    set({ filterJobId: jobId });
  },

  setError: (error) => {
    set({ error });
  },
}));
