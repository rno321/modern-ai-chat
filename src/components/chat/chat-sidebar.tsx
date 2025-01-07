'use client';

import { Box, List, ListItem, ListItemButton, ListItemText, Button, Typography, IconButton, Tooltip } from '@mui/material'
import { MessageSquarePlus, BrainCog, Trash2, Sun, Moon } from 'lucide-react'
import { format } from 'date-fns'
import { Chat } from '@/types/chat'
import { useChatStore } from '@/store/chat-store'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import UserDropdown from '../auth/user-dropdown'

export default function ChatSidebar() {
  const { chats, currentChatId, createNewChat, deleteChat, selectChat } = useChatStore()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleNewChat = () => {
    createNewChat()
  }

  const handleDeleteChat = (chatId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    deleteChat(chatId)
  }

  const handleSelectChat = (chatId: string) => {
    selectChat(chatId)
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'light' ? 'dark' : 'light')
  }

  if (!mounted) {
    return null
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo Section */}
      <Box 
        sx={{ 
          height: 60,
          pl: 2,
          pr: 2,
          borderBottom: 1, 
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box
          component={Link}
          href="/"
          sx={{ 
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            textDecoration: 'none',
            color: 'inherit',
            '&:hover': {
              opacity: 0.8
            }
          }}
        >
          <BrainCog size={32} color="#3b82f6" />
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#3b82f6' }}>
            AgentX
          </Typography>
        </Box>
      </Box>

      {/* New Chat Button */}
      <Box sx={{ px: 2, pt: 3 }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<MessageSquarePlus />}
          onClick={handleNewChat}
          sx={{
            bgcolor: 'rgba(59, 130, 246, 0.1)',
            color: 'primary.main',
            '&:hover': {
              bgcolor: 'rgba(59, 130, 246, 0.2)',
            }
          }}
        >
          New Chat
        </Button>
      </Box>

      <List sx={{ flex: 1, overflow: 'auto', px: 2 }}>
        {chats.map((chat) => (
          <ListItem 
            key={chat.id} 
            disablePadding
            secondaryAction={
              <IconButton 
                edge="end" 
                size="small"
                onClick={(e) => handleDeleteChat(chat.id, e)}
                sx={{ 
                  opacity: 0,
                  transition: 'opacity 0.2s',
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'error.main',
                  }
                }}
              >
                <Trash2 size={18} />
              </IconButton>
            }
            sx={{
              '&:hover .MuiIconButton-root': {
                opacity: 1,
              },
            }}
          >
            <ListItemButton
              selected={chat.id === currentChatId}
              onClick={() => handleSelectChat(chat.id)}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                },
              }}
            >
              <ListItemText
                primary={chat.title}
                secondary={format(new Date(chat.updatedAt), 'MMM d, yyyy')}
                primaryTypographyProps={{
                  noWrap: true,
                }}
                secondaryTypographyProps={{
                  noWrap: true,
                  sx: { opacity: 0.7 },
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* User Profile Section */}
      <Box sx={{ 
        height: 60,
        pl: 2,
        pr: 2,
        borderTop: 1, 
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <UserDropdown />
        <Tooltip title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}>
          <IconButton
            onClick={toggleTheme}
            size="small"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            {resolvedTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  )
}
