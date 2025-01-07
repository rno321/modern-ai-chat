import { create } from 'zustand'
import { Message, Role, Chat } from '@/types/chat'

interface ChatState {
  messages: Message[]
  chats: Chat[]
  currentChatId: string | null
  addMessage: (content: string, role: Role) => void
  createNewChat: () => void
  deleteChat: (chatId: string) => void
  selectChat: (chatId: string) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  chats: [],
  currentChatId: null,
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  addMessage: (content, role) => set((state) => {
    const newMessage = {
      id: Date.now().toString(),
      content,
      role,
      createdAt: new Date().toISOString(),
    }

    // Update messages
    const newMessages = [...state.messages, newMessage]

    // Update current chat with new message
    if (state.currentChatId) {
      const updatedChats = state.chats.map(chat => {
        if (chat.id === state.currentChatId) {
          return {
            ...chat,
            messages: newMessages,
            title: chat.title === 'New Chat' ? content.slice(0, 50) + (content.length > 50 ? '...' : '') : chat.title,
            updatedAt: new Date().toISOString()
          }
        }
        return chat
      })
      return {
        messages: newMessages,
        chats: updatedChats
      }
    }

    return { messages: newMessages }
  }),
  createNewChat: () => set((state) => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return {
      chats: [newChat, ...state.chats],
      currentChatId: newChat.id,
      messages: [] // Clear messages for new chat
    }
  }),
  deleteChat: (chatId: string) => set((state) => {
    const newChats = state.chats.filter(chat => chat.id !== chatId)
    const newCurrentChatId = chatId === state.currentChatId
      ? newChats[0]?.id || null
      : state.currentChatId
    
    // Get messages for the new current chat
    const newMessages = newCurrentChatId 
      ? newChats.find(chat => chat.id === newCurrentChatId)?.messages || []
      : []
    
    return {
      chats: newChats,
      currentChatId: newCurrentChatId,
      messages: newMessages
    }
  }),
  selectChat: (chatId: string) => set((state) => {
    const selectedChat = state.chats.find(chat => chat.id === chatId)
    return {
      currentChatId: chatId,
      messages: selectedChat?.messages || []
    }
  }),
}))
