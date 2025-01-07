'use client';

import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import { BrainCog } from 'lucide-react';
import Link from 'next/link';

export default function LandingHeader() {
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <BrainCog size={40} color="#3b82f6" />
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#3b82f6', fontSize: '1.8rem' }}>
            AgentX
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 4 }}>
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
        </Box>
      </Toolbar>
    </AppBar>
  );
}
