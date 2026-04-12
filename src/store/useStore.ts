import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserProgress {
  xp: number
  streak: number
  lastTrainingDate: string | null
  visualScore: number
  rank: string
}

interface ModuleStats {
  speedReading: {
    bestWPM: number
    totalWordsRead: number
    sessionsCompleted: number
  }
  focusLock: {
    bestDuration: number
    sessionsCompleted: number
  }
  peripheralExpand: {
    bestScore: number
    sessionsCompleted: number
  }
  colorSharp: {
    bestScore: number
    sessionsCompleted: number
  }
  visualMemory: {
    bestScore: number
    sessionsCompleted: number
  }
  eyeFlex: {
    totalMinutes: number
    sessionsCompleted: number
  }
}

interface AppState {
  userProgress: UserProgress
  moduleStats: ModuleStats
  addXP: (amount: number) => void
  updateStreak: () => void
  updateModuleStat: (module: keyof ModuleStats, stat: string, value: number) => void
  calculateRank: () => void
}

const RANKS = [
  { name: 'Blurry Eye', minXP: 0, color: '#888888' },
  { name: 'Waking Eye', minXP: 500, color: '#C0C0C0' },
  { name: 'Sharp Eye', minXP: 1500, color: '#00f5ff' },
  { name: 'Focused Eye', minXP: 4000, color: '#b4ff00' },
  { name: 'Eagle Eye', minXP: 10000, color: '#9b00ff' },
  { name: 'Hawk Vision', minXP: 25000, color: '#ffb800' },
  { name: 'Apex Vision', minXP: 60000, color: 'linear-gradient(90deg, #00f5ff, #b4ff00, #9b00ff)' },
]

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      userProgress: {
        xp: 0,
        streak: 0,
        lastTrainingDate: null,
        visualScore: 0,
        rank: 'Blurry Eye',
      },
      moduleStats: {
        speedReading: { bestWPM: 0, totalWordsRead: 0, sessionsCompleted: 0 },
        focusLock: { bestDuration: 0, sessionsCompleted: 0 },
        peripheralExpand: { bestScore: 0, sessionsCompleted: 0 },
        colorSharp: { bestScore: 0, sessionsCompleted: 0 },
        visualMemory: { bestScore: 0, sessionsCompleted: 0 },
        eyeFlex: { totalMinutes: 0, sessionsCompleted: 0 },
      },
      addXP: (amount) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            xp: state.userProgress.xp + amount,
          },
        }))
        get().calculateRank()
      },
      updateStreak: () => {
        const today = new Date().toDateString()
        const { lastTrainingDate, streak } = get().userProgress
        
        if (lastTrainingDate === today) {
          return // Already trained today
        }
        
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        
        if (lastTrainingDate === yesterday.toDateString()) {
          set((state) => ({
            userProgress: {
              ...state.userProgress,
              streak: state.userProgress.streak + 1,
              lastTrainingDate: today,
            },
          }))
        } else {
          set((state) => ({
            userProgress: {
              ...state.userProgress,
              streak: 1,
              lastTrainingDate: today,
            },
          }))
        }
      },
      updateModuleStat: (module, stat, value) => {
        set((state) => ({
          moduleStats: {
            ...state.moduleStats,
            [module]: {
              ...state.moduleStats[module],
              [stat]: value,
            },
          },
        }))
        get().calculateRank()
      },
      calculateRank: () => {
        const { xp } = get().userProgress
        let currentRank = RANKS[0]
        
        for (const rank of RANKS) {
          if (xp >= rank.minXP) {
            currentRank = rank
          }
        }
        
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            rank: currentRank.name,
          },
        }))
      },
    }),
    {
      name: 'visionx-storage',
    }
  )
)
