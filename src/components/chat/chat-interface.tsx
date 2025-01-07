'use client';

import { Box, Paper } from '@mui/material'
import { Message } from '@/types/chat'
import ChatMessages from './chat-messages'
import ChatInput from './chat-input'

export default function ChatInterface() {
  // TODO: Replace with actual messages from Zustand store
  const messages: Message[] = []

  const handleSendMessage = async (content: string) => {
    // TODO: Implement message sending logic with Anthropic AI
    console.log('Sending message:', content)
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
        <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
          <ChatMessages messages={messages} />
        </Box>
        
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <ChatInput onSendMessage={handleSendMessage} />
        </Box>
      </Paper>
    </Box>
  )
}
