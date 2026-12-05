import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/**
 * @typedef {'IDLE' | 'AI_SPEAKING' | 'USER_LISTENING' | 'PROCESSING' | 'COMPLETED'} InterviewStatus
 * 
 * @typedef {Object} SessionConfig
 * @property {string} role - Target job role (e.g. 'SDE-1', 'Frontend Developer')
 * @property {string} difficulty - 'Easy' | 'Medium' | 'Hard'
 * @property {string} interviewType - 'Technical' | 'Behavioral' | 'System Design' | 'DSA'
 * @property {Array<string>} techStack - Array of technologies (e.g. ['React', 'Node.js'])
 * @property {string} resumeFileName - Name of uploaded resume file
 * @property {number} totalQuestions - Total count of interview questions
 * 
 * @typedef {Object} TranscriptEntry
 * @property {string} id - Unique identifier for the transcript item
 * @property {'AI' | 'USER'} sender - The entity that spoke
 * @property {string} text - Message or transcription text
 * @property {string} timestamp - Formatted time string (e.g. "11:30 AM")
 */

const defaultSessionConfig = {
  role: 'SDE-1',
  difficulty: 'Medium',
  interviewType: 'Technical',
  techStack: ['JavaScript', 'React', 'Data Structures'],
  resumeFileName: '',
  totalQuestions: 5,
};

/**
 * Interview session state store persisted in sessionStorage so refreshing mid-interview
 * preserves the active session ID, configuration, question progress, and transcript.
 */
export const useInterviewStore = create(
  persist(
    (set, get) => ({
      status: 'IDLE',
      sessionId: null,
      sessionConfig: { ...defaultSessionConfig },
      currentQuestionIndex: 1,
      transcript: [],
      isMicOn: true,
      isCamOn: true,

      setSessionConfig: (config) => {
        set((state) => ({
          sessionConfig: {
            ...state.sessionConfig,
            ...config,
          },
        }));
      },

      /**
       * Initializes a live interview session and seeds the transcript with the first question.
       */
      startInterview: (sessionData) => {
        const initialTranscript = [];

        if (sessionData?.firstQuestion?.question) {
          initialTranscript.push({
            id: `msg_${Date.now()}`,
            sender: 'AI',
            text: sessionData.firstQuestion.question,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          });
        }

        set((state) => ({
          sessionId: sessionData.sessionId,
          sessionConfig: {
            ...state.sessionConfig,
            ...(sessionData.sessionConfig || {}),
          },
          status: 'AI_SPEAKING',
          currentQuestionIndex: 1,
          transcript: initialTranscript,
          isMicOn: true,
          isCamOn: true,
        }));
      },

      setStatus: (status) => {
        set({ status });
      },

      setCurrentQuestionIndex: (index) => {
        set({ currentQuestionIndex: index });
      },

      nextQuestion: () => {
        set((state) => ({ currentQuestionIndex: state.currentQuestionIndex + 1 }));
      },

      addTranscriptMessage: (sender, text) => {
        const newMessage = {
          id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          sender,
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        set((state) => ({
          transcript: [...state.transcript, newMessage],
        }));
      },

      toggleMic: () => {
        set((state) => ({ isMicOn: !state.isMicOn }));
      },

      toggleCam: () => {
        set((state) => ({ isCamOn: !state.isCamOn }));
      },

      /**
       * Resets interview state back to defaults.
       */
      resetInterview: () => {
        set({
          status: 'IDLE',
          sessionId: null,
          sessionConfig: { ...defaultSessionConfig },
          currentQuestionIndex: 1,
          transcript: [],
          isMicOn: true,
          isCamOn: true,
        });
      },
    }),
    {
      name: 'interviewace-session', // Key in sessionStorage
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        sessionId: state.sessionId,
        sessionConfig: state.sessionConfig,
        currentQuestionIndex: state.currentQuestionIndex,
        transcript: state.transcript,
        status: state.status,
        isMicOn: state.isMicOn,
        isCamOn: state.isCamOn,
      }),
    }
  )
);
