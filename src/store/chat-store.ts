import { create } from 'zustand'
import { Message, Role } from '@/types/chat'

interface ChatState {
  messages: Message[]
  addMessage: (content: string, role: Role) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  addMessage: (content, role) => set((state) => ({
    messages: [...state.messages, {
      id: Date.now().toString(),
      content,
      role,
      createdAt: new Date().toISOString(),
    }],
  })),
}))
