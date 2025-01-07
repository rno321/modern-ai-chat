'use client';

import { Box, Button, Container, Typography } from '@mui/material';
import { ChevronRight } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function HeroSection() {
  const { resolvedTheme } = useTheme();

  return (
    <Box sx={{ 
      py: { xs: 6, md: 8 },
      textAlign: 'center',
      background: resolvedTheme === 'light' 
        ? 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)'
        : 'linear-gradient(180deg, #111827 0%, #1e1b4b 100%)'
    }}>
      <Container maxWidth="md">
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
          Generate n8n Workflows with <span style={{ color: resolvedTheme === 'light' ? '#3b82f6' : '#60a5fa' }}>AI</span>
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph sx={{ fontSize: '1.1rem' }}>
          Transform your ideas into powerful n8n workflows instantly. Just describe what you
          want to achieve, and let AI do the heavy lifting.
        </Typography>
        <Button
          variant="contained"
          size="large"
          endIcon={<ChevronRight />}
          href="/generator"
          sx={{ mt: 4, borderRadius: 2 }}
        >
          Try Generator
        </Button>
      </Container>
    </Box>
  );
}
