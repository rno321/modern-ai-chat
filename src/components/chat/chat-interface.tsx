'use client';

import { Box, Paper, Alert, Snackbar } from '@mui/material'
import { Message } from '@/types/chat'
import ChatMessages from './chat-messages'
import ChatInput from './chat-input'
import { useChatStore } from '@/store/chat-store'
import { useState } from 'react'

export default function ChatInterface() {
  const { messages, addMessage, isLoading, setIsLoading, currentChatId } = useChatStore()
  const [error, setError] = useState<string | null>(null)

  const handleSendMessage = async (content: string) => {
    if (!currentChatId) return

    // Add user message
    addMessage(content, 'user')
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: content }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response from the model')
      }

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }

      addMessage(data.message, 'assistant')
    } catch (error) {
      console.error('Error sending message:', error)
      setError(error instanceof Error ? error.message : 'An error occurred while processing your message')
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

      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setError(null)} 
          severity="error" 
          variant="filled"
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  )
}
