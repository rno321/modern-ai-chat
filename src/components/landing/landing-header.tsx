'use client';

import { AppBar, Box, Toolbar, Typography, Link as MuiLink } from '@mui/material';
import { BrainCog } from 'lucide-react';

interface LandingHeaderProps {
  onFeatureClick: () => void;
  onPricingClick: () => void;
}

export default function LandingHeader({ onFeatureClick, onPricingClick }: LandingHeaderProps) {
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
          <MuiLink 
            component="button"
            color="inherit" 
            underline="none" 
            sx={{ 
              fontSize: '1.1rem', 
              fontWeight: 500,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              '&:hover': { opacity: 0.8 }
            }}
            onClick={onFeatureClick}
          >
            Features
          </MuiLink>
          <MuiLink 
            component="button"
            color="inherit" 
            underline="none" 
            sx={{ 
              fontSize: '1.1rem', 
              fontWeight: 500,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              '&:hover': { opacity: 0.8 }
            }}
            onClick={onPricingClick}
          >
            Pricing
          </MuiLink>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
