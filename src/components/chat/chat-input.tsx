'use client'

import { useState, useRef, useEffect } from 'react'
import { Box, TextField, IconButton, CircularProgress } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

interface ChatInputProps {
  onSendMessage: (content: string) => void
  isLoading?: boolean
  disabled?: boolean
}

export default function ChatInput({ onSendMessage, isLoading = false, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // Keep focus after component updates
  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus()
    }
  }, [isLoading, disabled]) // Re-focus after loading state changes or when enabled

  const handleSend = () => {
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim())
      setMessage('')
      // Ensure focus is maintained after sending
      setTimeout(() => {
        inputRef.current?.focus()
      }, 0)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading && !disabled) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <TextField
        inputRef={inputRef}
        fullWidth
        multiline
        maxRows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder={disabled ? "Select or create a new chat to start" : "Type a message..."}
        disabled={isLoading || disabled}
        autoFocus
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
          },
        }}
      />
      <IconButton 
        onClick={handleSend} 
        disabled={!message.trim() || isLoading || disabled}
        color="primary"
        sx={{ alignSelf: 'flex-end' }}
      >
        {isLoading ? <CircularProgress size={24} /> : <SendIcon />}
      </IconButton>
    </Box>
  )
}
