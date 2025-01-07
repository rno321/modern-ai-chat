'use client';

import { AppBar, Box, Toolbar, Typography, IconButton, Tooltip } from '@mui/material';
import { BrainCog, Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function LandingHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'light' ? 'dark' : 'light');
  };

  if (!mounted) {
    return null;
  }

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <BrainCog size={40} color="#3b82f6" />
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#3b82f6', fontSize: '1.8rem' }}>
            AgentX
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Link 
            href="/#features" 
            style={{ 
              fontSize: '1.1rem', 
              fontWeight: 500,
              color: 'inherit',
              textDecoration: 'none'
            }}
          >
            Features
          </Link>
          <Link 
            href="/#pricing"
            style={{ 
              fontSize: '1.1rem', 
              fontWeight: 500,
              color: 'inherit',
              textDecoration: 'none'
            }}
          >
            Pricing
          </Link>
          <Tooltip title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton 
              onClick={toggleTheme}
              size="small"
              sx={{ ml: 1 }}
            >
              {resolvedTheme === 'light' ? (
                <Moon size={20} />
              ) : (
                <Sun size={20} />
              )}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
