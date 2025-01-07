'use client';

import { Box, Avatar, Typography, Paper } from '@mui/material'
import { Message } from '@/types/chat'
import { Bot, User } from 'lucide-react'

interface ChatMessagesProps {
  messages: Message[]
}

export default function ChatMessages({ messages }: ChatMessagesProps) {
  if (messages.length === 0) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="body1" color="text.secondary">
          Start a conversation by typing a message below
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {messages.map((message) => (
        <Box
          key={message.id}
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'flex-start',
          }}
        >
          <Avatar
            sx={{
              bgcolor: message.role === 'assistant' ? 'primary.main' : 'secondary.main',
            }}
          >
            {message.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
          </Avatar>
          
          <Paper
            elevation={0}
            sx={{
              p: 2,
              maxWidth: '80%',
              bgcolor: message.role === 'assistant' ? 'primary.light' : 'secondary.light',
              borderRadius: 2,
            }}
          >
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {message.content}
            </Typography>
          </Paper>
        </Box>
      ))}
    </Box>
  )
}
