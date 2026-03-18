import { create } from 'zustand'

interface CanvasState {
  isAIChatOpen: boolean
  currentTool: string
  selectedElementIds: string[]

  toggleAIChat: () => void
  setCurrentTool: (tool: string) => void
  setSelectedElements: (ids: string[]) => void
}

export const useCanvasStore = create<CanvasState>((set) => ({
  isAIChatOpen: false,
  currentTool: 'select',
  selectedElementIds: [],

  toggleAIChat: () => set((state) => ({ isAIChatOpen: !state.isAIChatOpen })),
  setCurrentTool: (tool) => set({ currentTool: tool }),
  setSelectedElements: (ids) => set({ selectedElementIds: ids }),
}))
