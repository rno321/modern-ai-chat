/**
 * Represents valid JSON values that can be stored in the database.
 * This type is used for fields that accept JSON data.
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

/**
 * Type definition for the entire database schema.
 * Generated from Supabase and matches the SQL schema.
 */
export interface Database {
  public: {
    Tables: {
      /** User profiles and authentication information */
      users: {
        Row: {
          /** UUID from auth.users */
          id: string
          /** User's email address */
          email: string
          /** Optional full name of the user */
          full_name: string | null
          /** Optional URL to user's avatar image */
          avatar_url: string | null
          /** Timestamp of when the user was created */
          created_at: string
          /** Timestamp of when the user was last updated */
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      /** Chat conversations between users and the AI */
      chats: {
        Row: {
          /** Unique identifier for the chat */
          id: string
          /** Reference to the user who owns this chat */
          user_id: string
          /** Title of the chat conversation */
          title: string
          /** Timestamp of when the chat was created */
          created_at: string
          /** Timestamp of when the chat was last updated */
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          created_at?: string
          updated_at?: string
        }
      }
      /** Individual messages within chat conversations */
      messages: {
        Row: {
          /** Unique identifier for the message */
          id: string
          /** Reference to the chat this message belongs to */
          chat_id: string
          /** Whether this is a user message or AI response */
          role: 'user' | 'assistant'
          /** The actual message content */
          content: string
          /** Timestamp of when the message was created */
          created_at: string
          /** Timestamp of when the message was last updated */
          updated_at: string
          /** Number of tokens used for AI responses */
          tokens_used: number | null
        }
        Insert: {
          id?: string
          chat_id: string
          role: 'user' | 'assistant'
          content: string
          created_at?: string
          updated_at?: string
          tokens_used?: number | null
        }
        Update: {
          id?: string
          chat_id?: string
          role?: 'user' | 'assistant'
          content?: string
          created_at?: string
          updated_at?: string
          tokens_used?: number | null
        }
      }
    }
    /** Views defined in the database (none currently) */
    Views: {
      [_ in never]: never
    }
    /** Functions defined in the database (none currently) */
    Functions: {
      [_ in never]: never
    }
    /** Enums defined in the database (none currently) */
    Enums: {
      [_ in never]: never
    }
  }
}
