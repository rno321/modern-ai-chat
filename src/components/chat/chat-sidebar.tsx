'use client';

import { Box, List, ListItem, ListItemButton, ListItemText, Button, Typography } from '@mui/material'
import { MessageSquarePlus, Settings, BrainCog } from 'lucide-react'
import { format } from 'date-fns'
import { Chat } from '@/types/chat'

export default function ChatSidebar() {
  // TODO: Replace with actual chat history from Zustand store
  const chats: Chat[] = []

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo Section */}
      <Box sx={{ 
        p: 2, 
        borderBottom: 1, 
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}>
        <BrainCog size={32} color="#3b82f6" />
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#3b82f6' }}>
          AGENTX
        </Typography>
      </Box>

      {/* New Chat Button */}
      <Box sx={{ p: 2 }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<MessageSquarePlus />}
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

      <List sx={{ flex: 1, overflow: 'auto', px: 1 }}>
        {chats.map((chat) => (
          <ListItem key={chat.id} disablePadding>
            <ListItemButton
              selected={false}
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

      <Box sx={{ p: 2, mt: 'auto' }}>
        <Button
          fullWidth
          startIcon={<Settings size={20} />}
          sx={{
            justifyContent: 'flex-start',
            color: 'text.secondary',
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          Settings
        </Button>
      </Box>
    </Box>
  )
}
