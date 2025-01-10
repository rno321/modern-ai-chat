/**
 * Represents the role of a message sender in a chat conversation.
 * - 'user': Messages sent by the human user
 * - 'assistant': Messages sent by the AI assistant
 */
export type Role = 'user' | 'assistant'

/**
 * Represents a single message in a chat conversation.
 * Maps to the 'messages' table in the database.
 */
export interface Message {
  /** Unique identifier for the message */
  id: string
  /** Who sent the message - either the user or the AI assistant */
  role: Role
  /** The actual text content of the message */
  content: string
  /** Timestamp when the message was created */
  createdAt: string
  /** Timestamp when the message was last updated */
  updatedAt: string
}

/**
 * Represents a chat conversation between a user and the AI assistant.
 * Maps to the 'chats' table in the database.
 */
export interface Chat {
  /** Unique identifier for the chat */
  id: string
  /** Title of the chat conversation */
  title: string
  /** Array of messages in this chat */
  messages: Message[]
  /** Timestamp when the chat was created */
  createdAt: string
  /** Timestamp when the chat was last updated */
  updatedAt: string
}

/**
 * Represents the current state of all chats for a user.
 * Used for managing chat state in the application.
 */
export interface ChatHistory {
  /** Array of all chat conversations */
  chats: Chat[]
  /** ID of the currently selected chat, null if no chat is selected */
  currentChatId: string | null
}
