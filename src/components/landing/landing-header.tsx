'use client';

import { AppBar, Box, Button, Container, IconButton, Toolbar, Typography } from '@mui/material';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/auth-context';
import UserDropdown from '../auth/user-dropdown';
import { useState } from 'react';
import { AuthModal } from '../auth/auth-modal';
import { BrainCog } from 'lucide-react';
import { DarkMode, LightMode } from '@mui/icons-material';

export default function LandingHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: resolvedTheme === 'light' ? '#f8fafc' : '#111827',
        borderBottom: '1px solid',
        borderColor: resolvedTheme === 'light' ? '#e2e8f0' : '#1f2937',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <BrainCog size={32} color={resolvedTheme === 'light' ? '#3b82f6' : '#60a5fa'} />
              <Typography variant="h6" component="span" sx={{ fontWeight: 'bold', color: resolvedTheme === 'light' ? '#3b82f6' : '#60a5fa' }}>
                AgentX
              </Typography>
            </Box>
          </Link>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              color="inherit"
              onClick={() => {
                const featuresSection = document.getElementById('features');
                featuresSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              sx={{ 
                textTransform: 'none',
                color: resolvedTheme === 'light' ? '#1f2937' : '#e2e8f0',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: resolvedTheme === 'light' ? '#3b82f6' : '#60a5fa',
                }
              }}
            >
              Features
            </Button>
            <Button
              color="inherit"
              onClick={() => {
                const pricingSection = document.getElementById('pricing');
                pricingSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              sx={{ 
                textTransform: 'none',
                color: resolvedTheme === 'light' ? '#1f2937' : '#e2e8f0',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: resolvedTheme === 'light' ? '#3b82f6' : '#60a5fa',
                }
              }}
            >
              Pricing
            </Button>
            <IconButton 
              onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
              sx={{ 
                color: resolvedTheme === 'light' ? '#1f2937' : '#e2e8f0',
              }}
            >
              {resolvedTheme === 'light' ? <DarkMode /> : <LightMode />}
            </IconButton>
            {user ? (
              <UserDropdown />
            ) : (
              <Button
                variant="contained"
                onClick={() => setShowAuthModal(true)}
                sx={{ borderRadius: 2 }}
              >
                Sign In
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>

      <AuthModal 
        open={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </AppBar>
  );
}
