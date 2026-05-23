import { create } from 'zustand';
import { Job, InterviewRubric } from '../types';
import { mockJobs } from '../mocks/mockData';

interface JobStoreState {
  jobs: Job[];
  selectedJob: Job | null;
  isLoading: boolean;
  error: string | null;
  
  fetchJobs: () => Promise<void>;
  getJobById: (id: string) => Job | undefined;
  createJob: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Job>;
  updateJob: (id: string, job: Partial<Job>) => Promise<Job>;
  deleteJob: (id: string) => Promise<void>;
  selectJob: (job: Job | null) => void;
  setError: (error: string | null) => void;
  publishJob: (id: string) => Promise<void>;
  closeJob: (id: string) => Promise<void>;
}

export const useJobStore = create<JobStoreState>((set, get) => ({
  jobs: [],
  selectedJob: null,
  isLoading: false,
  error: null,

  fetchJobs: async () => {
    set({ isLoading: true, error: null });
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      set({ jobs: mockJobs, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch jobs';
      set({ error: message, isLoading: false });
    }
  },

  getJobById: (id: string) => {
    return get().jobs.find((job) => job.id === id);
  },

  createJob: async (jobData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newJob: Job = {
        ...jobData,
        id: `job-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      set((state) => ({ jobs: [...state.jobs, newJob], isLoading: false }));
      return newJob;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create job';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateJob: async (id: string, jobData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updated: Job = {
        ...get().jobs.find((j) => j.id === id)!,
        ...jobData,
        updatedAt: new Date(),
      };
      set((state) => ({
        jobs: state.jobs.map((j) => (j.id === id ? updated : j)),
        isLoading: false,
      }));
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update job';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  deleteJob: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        jobs: state.jobs.filter((j) => j.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete job';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  selectJob: (job) => {
    set({ selectedJob: job });
  },

  setError: (error) => {
    set({ error });
  },

  publishJob: async (id: string) => {
    const state = get();
    const job = state.jobs.find((j) => j.id === id);
    if (!job) throw new Error('Job not found');

    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updated: Job = {
        ...job,
        status: 'published',
        updatedAt: new Date(),
      };
      set((state) => ({
        jobs: state.jobs.map((j) => (j.id === id ? updated : j)),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to publish job';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  closeJob: async (id: string) => {
    const state = get();
    const job = state.jobs.find((j) => j.id === id);
    if (!job) throw new Error('Job not found');

    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const updated: Job = {
        ...job,
        status: 'closed',
        updatedAt: new Date(),
      };
      set((state) => ({
        jobs: state.jobs.map((j) => (j.id === id ? updated : j)),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to close job';
      set({ error: message, isLoading: false });
      throw error;
    }
  },
}));
