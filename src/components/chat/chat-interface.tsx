'use client';

import { Box, Paper } from '@mui/material'
import { Message } from '@/types/chat'
import ChatMessages from './chat-messages'
import ChatInput from './chat-input'
import { useChatStore } from '@/store/chat-store'

export default function ChatInterface() {
  const { messages, addMessage, isLoading, setIsLoading, currentChatId } = useChatStore()

  const handleSendMessage = async (content: string) => {
    // Don't send if no chat is selected
    if (!currentChatId) return

    // Add user message
    addMessage(content, 'user')
    setIsLoading(true)

    try {
      // TODO: Replace with your actual API endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: content }),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      const data = await response.json()
      addMessage(data.message, 'assistant')
    } catch (error) {
      console.error('Error sending message:', error)
      // Optionally add an error message to the chat
      addMessage('Sorry, there was an error processing your message.', 'assistant')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: { xs: 1, sm: 2, md: 3 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
          borderRadius: 2,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ flex: 1, overflow: 'auto', p: 2, scrollBehavior: 'smooth' }}>
          <ChatMessages messages={messages} />
        </Box>
        
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <ChatInput 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading}
            disabled={!currentChatId}
          />
        </Box>
      </Paper>
    </Box>
  )
}
