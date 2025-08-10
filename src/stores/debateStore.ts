import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { io, Socket } from 'socket.io-client';
import axios from 'axios';

interface Debate {
  id: number;
  title: string;
  description?: string;
  topic: string;
  category: string;
  difficulty: string;
  format: string;
  maxDuration: number;
  roundTime: number;
  totalRounds: number;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  isPublic: boolean;
  isFeatured: boolean;
  maxSpectators: number;
  currentSpectators: number;
  proUserId?: number;
  conUserId?: number;
  moderatorId?: number;
  winnerId?: number;
  winnerSide?: 'pro' | 'con' | 'draw';
  proScore?: number;
  conScore?: number;
  scheduledAt?: string;
  startedAt?: string;
  endedAt?: string;
  settings?: any;
  rules?: any;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

interface DebateRound {
  id: number;
  debateId: number;
  roundNumber: number;
  roundType: string;
  speakerId: number;
  speakerSide: 'pro' | 'con';
  argumentText?: string;
  timeUsed: number;
  timeLimit: number;
  aiScore?: number;
  aiFeedback?: any;
  audienceReactions?: any;
  isCompleted: boolean;
  startedAt?: string;
  endedAt?: string;
}

interface ActiveDebate {
  id: number;
  status: string;
  participants: Set<number>;
  spectators: Set<number>;
  currentRound: number;
  roundTimer?: NodeJS.Timeout;
  roundStartTime?: Date;
  roundEndTime?: Date;
  currentSpeaker?: number;
  currentSide?: 'pro' | 'con';
  arguments: DebateRound[];
  scores: {
    pro: number;
    con: number;
  };
  audienceReactions: {
    pro: number;
    con: number;
  };
}

interface DebateState {
  debates: Debate[];
  activeDebate: ActiveDebate | null;
  currentDebate: Debate | null;
  debateRounds: DebateRound[];
  isLoading: boolean;
  error: string | null;
  socket: Socket | null;
  isConnected: boolean;
}

interface DebateActions {
  // Debate management
  fetchDebates: (filters?: any) => Promise<void>;
  fetchDebate: (id: number) => Promise<void>;
  createDebate: (debateData: any) => Promise<void>;
  joinDebate: (debateId: number, role: 'participant' | 'spectator') => Promise<void>;
  leaveDebate: (debateId: number) => void;
  startDebate: (debateId: number) => void;
  endDebate: (debateId: number) => void;
  
  // Real-time actions
  submitArgument: (argument: string, roundNumber?: number) => void;
  giveAudienceReaction: (side: 'pro' | 'con', reaction: number) => void;
  
  // Socket management
  connectSocket: () => void;
  disconnectSocket: () => void;
  
  // State management
  setCurrentDebate: (debate: Debate | null) => void;
  updateActiveDebate: (updates: Partial<ActiveDebate>) => void;
  clearError: () => void;
}

type DebateStore = DebateState & DebateActions;

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const useDebateStore = create<DebateStore>()(
  subscribeWithSelector((set, get) => ({
    // State
    debates: [],
    activeDebate: null,
    currentDebate: null,
    debateRounds: [],
    isLoading: false,
    error: null,
    socket: null,
    isConnected: false,

    // Actions
    fetchDebates: async (filters = {}) => {
      set({ isLoading: true, error: null });
      
      try {
        const response = await axios.get('/debates', { params: filters });
        set({
          debates: response.data.debates,
          isLoading: false,
          error: null
        });
      } catch (error: any) {
        const errorMessage = error.response?.data?.error || 'Failed to fetch debates';
        set({
          isLoading: false,
          error: errorMessage
        });
      }
    },

    fetchDebate: async (id: number) => {
      set({ isLoading: true, error: null });
      
      try {
        const [debateResponse, roundsResponse] = await Promise.all([
          axios.get(`/debates/${id}`),
          axios.get(`/debates/${id}/rounds`)
        ]);
        
        set({
          currentDebate: debateResponse.data.debate,
          debateRounds: roundsResponse.data.rounds,
          isLoading: false,
          error: null
        });
      } catch (error: any) {
        const errorMessage = error.response?.data?.error || 'Failed to fetch debate';
        set({
          isLoading: false,
          error: errorMessage
        });
      }
    },

    createDebate: async (debateData: any) => {
      set({ isLoading: true, error: null });
      
      try {
        const response = await axios.post('/debates', debateData);
        const newDebate = response.data.debate;
        
        set(state => ({
          debates: [newDebate, ...state.debates],
          currentDebate: newDebate,
          isLoading: false,
          error: null
        }));
        
        return newDebate;
      } catch (error: any) {
        const errorMessage = error.response?.data?.error || 'Failed to create debate';
        set({
          isLoading: false,
          error: errorMessage
        });
        throw new Error(errorMessage);
      }
    },

    joinDebate: async (debateId: number, role: 'participant' | 'spectator') => {
      const { socket, currentDebate } = get();
      
      if (!socket) {
        throw new Error('Socket not connected');
      }

      const { user } = useAuthStore.getState();
      if (!user) {
        throw new Error('User not authenticated');
      }

      socket.emit('join-debate', {
        debateId,
        role,
        userId: user.id
      });

      // Update current debate if joining as participant
      if (role === 'participant' && currentDebate?.id === debateId) {
        set({ currentDebate: { ...currentDebate, status: 'live' } });
      }
    },

    leaveDebate: (debateId: number) => {
      const { socket } = get();
      const { user } = useAuthStore.getState();
      
      if (socket && user) {
        socket.emit('leave-debate', { debateId, userId: user.id });
      }
      
      set({ activeDebate: null, currentDebate: null });
    },

    startDebate: (debateId: number) => {
      const { socket } = get();
      const { user } = useAuthStore.getState();
      
      if (socket && user) {
        socket.emit('start-debate', { debateId, userId: user.id });
      }
    },

    endDebate: (debateId: number) => {
      const { socket } = get();
      const { user } = useAuthStore.getState();
      
      if (socket && user) {
        socket.emit('end-debate', { debateId, userId: user.id });
      }
    },

    submitArgument: (argument: string, roundNumber?: number) => {
      const { socket, currentDebate } = get();
      const { user } = useAuthStore.getState();
      
      if (!socket || !currentDebate || !user) {
        throw new Error('Cannot submit argument');
      }

      socket.emit('submit-argument', {
        debateId: currentDebate.id,
        userId: user.id,
        argument,
        roundNumber
      });
    },

    giveAudienceReaction: (side: 'pro' | 'con', reaction: number) => {
      const { socket, currentDebate } = get();
      const { user } = useAuthStore.getState();
      
      if (!socket || !currentDebate || !user) {
        throw new Error('Cannot give reaction');
      }

      socket.emit('audience-reaction', {
        debateId: currentDebate.id,
        userId: user.id,
        side,
        reaction
      });
    },

    connectSocket: () => {
      const { socket } = get();
      
      if (socket?.connected) {
        return;
      }

      const newSocket = io(SOCKET_URL, {
        autoConnect: true,
        withCredentials: true
      });

      // Socket event handlers
      newSocket.on('connect', () => {
        set({ isConnected: true });
        console.log('Socket connected');
      });

      newSocket.on('disconnect', () => {
        set({ isConnected: false });
        console.log('Socket disconnected');
      });

      newSocket.on('debate-joined', (data) => {
        set({
          activeDebate: {
            id: data.debate.id,
            status: data.debate.status,
            participants: new Set(data.participants),
            spectators: new Set(data.spectators),
            currentRound: data.debate.currentRound || 1,
            currentSpeaker: data.debate.currentSpeaker,
            currentSide: data.debate.currentSide,
            roundStartTime: data.debate.roundStartTime ? new Date(data.debate.roundStartTime) : undefined,
            roundEndTime: data.debate.roundEndTime ? new Date(data.debate.roundEndTime) : undefined,
            arguments: [],
            scores: data.debate.scores || { pro: 0, con: 0 },
            audienceReactions: data.debate.audienceReactions || { pro: 0, con: 0 }
          }
        });
      });

      newSocket.on('debate-started', (data) => {
        set(state => ({
          activeDebate: state.activeDebate ? {
            ...state.activeDebate,
            status: 'live',
            currentRound: data.currentRound,
            currentSpeaker: data.currentSpeaker,
            currentSide: data.currentSide,
            roundStartTime: new Date(data.roundStartTime),
            roundEndTime: new Date(data.roundEndTime)
          } : null
        }));
      });

      newSocket.on('argument-submitted', (data) => {
        set(state => ({
          debateRounds: [...state.debateRounds, {
            id: data.roundId,
            debateId: state.currentDebate?.id || 0,
            roundNumber: state.activeDebate?.currentRound || 1,
            roundType: 'argument',
            speakerId: data.speakerId,
            speakerSide: data.side,
            argumentText: data.argument,
            timeUsed: 0,
            timeLimit: 0,
            aiScore: data.aiScore,
            isCompleted: true,
            endedAt: data.timestamp
          }],
          activeDebate: state.activeDebate ? {
            ...state.activeDebate,
            scores: data.scores,
            arguments: [...state.activeDebate.arguments, {
              id: data.roundId,
              speakerId: data.speakerId,
              side: data.side,
              argument: data.argument,
              timestamp: data.timestamp,
              aiScore: data.aiScore
            }]
          } : null
        }));
      });

      newSocket.on('round-advanced', (data) => {
        set(state => ({
          activeDebate: state.activeDebate ? {
            ...state.activeDebate,
            currentRound: data.currentRound,
            currentSpeaker: data.currentSpeaker,
            currentSide: data.currentSide,
            roundStartTime: new Date(data.roundStartTime),
            roundEndTime: new Date(data.roundEndTime)
          } : null
        }));
      });

      newSocket.on('audience-reaction-updated', (data) => {
        set(state => ({
          activeDebate: state.activeDebate ? {
            ...state.activeDebate,
            audienceReactions: data.totalReactions
          } : null
        }));
      });

      newSocket.on('debate-ended', (data) => {
        set({
          activeDebate: null,
          currentDebate: state => state.currentDebate ? {
            ...state.currentDebate,
            status: 'completed',
            endedAt: new Date().toISOString(),
            winnerId: data.winner.userId,
            winnerSide: data.winner.side,
            proScore: data.finalScores.pro,
            conScore: data.finalScores.con
          } : null
        });
      });

      newSocket.on('error', (error) => {
        set({ error: error.message });
      });

      set({ socket: newSocket });
    },

    disconnectSocket: () => {
      const { socket } = get();
      
      if (socket) {
        socket.disconnect();
        set({ socket: null, isConnected: false });
      }
    },

    setCurrentDebate: (debate: Debate | null) => {
      set({ currentDebate: debate });
    },

    updateActiveDebate: (updates: Partial<ActiveDebate>) => {
      set(state => ({
        activeDebate: state.activeDebate ? {
          ...state.activeDebate,
          ...updates
        } : null
      }));
    },

    clearError: () => {
      set({ error: null });
    }
  }))
);

// Auto-connect socket when user is authenticated
useDebateStore.subscribe(
  (state) => state.isConnected,
  (isConnected) => {
    if (!isConnected) {
      const { isAuthenticated } = useAuthStore.getState();
      if (isAuthenticated) {
        useDebateStore.getState().connectSocket();
      }
    }
  }
);

// Connect socket when user logs in
useAuthStore.subscribe(
  (state) => state.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) {
      useDebateStore.getState().connectSocket();
    } else {
      useDebateStore.getState().disconnectSocket();
    }
  }
);
