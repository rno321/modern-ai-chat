'use client';

import { Box, Container, Grid, Typography, Link } from '@mui/material';
import { BrainCog } from 'lucide-react';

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
                  textDecoration: 'none'
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#3b82f6',
                    transition: 'color 0.2s',
                    '&:hover': {
                      color: '#2563eb'
                    }
                  }}
                >
                  Terms of Service
                </Typography>
              </Link>
              <Link 
                href="/privacy" 
                style={{ 
                  textDecoration: 'none'
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#3b82f6',
                    transition: 'color 0.2s',
                    '&:hover': {
                      color: '#2563eb'
                    }
                  }}
                >
                  Privacy Policy
                </Typography>
              </Link>
              <Link 
                href="/disclaimer" 
                style={{ 
                  textDecoration: 'none'
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#3b82f6',
                    transition: 'color 0.2s',
                    '&:hover': {
                      color: '#2563eb'
                    }
                  }}
                >
                  Disclaimer
                </Typography>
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
                textDecoration: 'none'
              }}
            >
              support@agentx.biz
            </Link>
          </Grid>
        </Grid>
        <Typography 
          variant="body2" 
          color="text.secondary" 
          align="center" 
          sx={{ 
            mt: 4, 
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.5,
            '& .heart': {
              color: '#e11d48',
              display: 'inline-flex',
            },
          }}
        >
          Made with <span className="heart">❤️</span> for the{' '}
          <Link 
            href="https://n8n.io" 
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              textDecoration: 'none',
              fontWeight: 500,
              color: '#3b82f6'
            }}
          >
            n8n
          </Link>{' '}
          community
        </Typography>
      </Container>
    </Box>
  );
}
