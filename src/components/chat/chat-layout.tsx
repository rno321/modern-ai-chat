'use client';

import { ReactNode } from 'react'
import { Box, Drawer, useTheme, useMediaQuery } from '@mui/material'
import ChatSidebar from './chat-sidebar'

interface ChatLayoutProps {
  children: ReactNode
}

const DRAWER_WIDTH = 300

export default function ChatLayout({ children }: ChatLayoutProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            bgcolor: 'background.default',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <ChatSidebar />
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          height: '100vh',
          overflow: 'hidden',
          bgcolor: 'background.default',
          position: 'relative',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
