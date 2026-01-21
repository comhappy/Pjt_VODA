import { create } from 'zustand';

export const useStreamStore = create((set, get) => ({
  session: null,
  subscribers: [],
  isConnected: false,
  error: null,

  setSession: (session) => set({ session, isConnected: !!session }),

  addSubscriber: ({ streamManager, name }) =>
    set((state) => ({
      subscribers: [...state.subscribers, { streamManager, name }],
    })),

  removeSubscriber: (streamId) =>
    set((state) => ({
      subscribers: state.subscribers.filter(
        (sub) => sub.streamManager.stream.streamId !== streamId
      ),
    })),

  setError: (error) => set({ error }),

  reset: () =>
    set({
      session: null,
      subscribers: [],
      isConnected: false,
      error: null,
    }),
}));
