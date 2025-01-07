'use client';

import { useEffect, useRef } from 'react'
import { Box, Avatar, Typography, Paper, useTheme } from '@mui/material'
import { Message } from '@/types/chat'
import { BrainCog } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'

interface ChatMessagesProps {
  messages: Message[]
}

export default function ChatMessages({ messages }: ChatMessagesProps) {
  const theme = useTheme()
  const { user } = useAuth()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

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
          Please describe your workflow...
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
              bgcolor: message.role === 'assistant' ? 'primary.main' : 'common.white',
              border: message.role === 'user' ? 1 : 0,
              borderColor: 'divider'
            }}
            src={message.role === 'user' ? user?.user_metadata?.avatar_url : undefined}
          >
            {message.role === 'assistant' ? <BrainCog size={20} /> : null}
          </Avatar>
          
          <Paper
            elevation={0}
            sx={{
              p: 2,
              maxWidth: '80%',
              bgcolor: theme.palette.mode === 'dark' 
                ? message.role === 'assistant' ? 'grey.900' : 'primary.900'
                : message.role === 'assistant' ? 'grey.100' : 'primary.50',
              borderRadius: 2,
              color: theme.palette.mode === 'dark' ? 'common.white' : 'text.primary',
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                whiteSpace: 'pre-wrap',
                color: 'inherit'
              }}
            >
              {message.content}
            </Typography>
          </Paper>
        </Box>
      ))}
      <div ref={messagesEndRef} />
    </Box>
  )
}
