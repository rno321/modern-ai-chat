'use client';

import { Box, Container, Grid, Typography } from '@mui/material';
import { BrainCog } from 'lucide-react';
import Link from 'next/link';

export default function LandingFooter() {
  return (
    <Box component="footer" sx={{ 
      mt: 'auto',
      py: { xs: 4, md: 5 },
      px: 2,
      backgroundColor: 'background.paper',
      borderTop: '1px solid',
      borderColor: 'divider'
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <BrainCog size={32} color="#3b82f6" />
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#3b82f6', fontSize: '1.5rem' }}>
                AgentX
              </Typography>
            </Box>
            <Typography color="text.secondary" sx={{ fontSize: '1rem', lineHeight: 1.6 }}>
              Transform your ideas into powerful n8n workflows instantly with AI-powered automation.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
              LEGAL
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link 
                href="/terms" 
                style={{ 
                  fontSize: '1rem',
                  color: 'inherit',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                Terms of Service
              </Link>
              <Link 
                href="/privacy" 
                style={{ 
                  fontSize: '1rem',
                  color: 'inherit',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                Privacy Policy
              </Link>
              <Link 
                href="/disclaimer" 
                style={{ 
                  fontSize: '1rem',
                  color: 'inherit',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                Disclaimer
              </Link>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
              CONTACT
            </Typography>
            <Typography paragraph sx={{ fontSize: '1rem', lineHeight: 1.6, mb: 2 }}>
              Have questions or feedback? We'd love to hear from you.
            </Typography>
            <Link 
              href="mailto:support@agentx.biz"
              style={{ 
                fontSize: '1rem',
                color: '#1976d2',
                fontWeight: 500,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              support@agentx.biz
            </Link>
          </Grid>
        </Grid>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, fontSize: '0.9rem' }}>
          Made with ❤️ for the n8n community
        </Typography>
      </Container>
    </Box>
  );
}
