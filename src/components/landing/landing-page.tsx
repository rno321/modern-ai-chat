'use client';

import { Box, Button, Container, Typography, Card, CardContent, CardActions, Grid, AppBar, Toolbar, Link as MuiLink, IconButton } from '@mui/material';
import { BrainCog, Zap, Clock, Code, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

const pricingTiers = [
  {
    title: 'Free',
    price: '0',
    description: 'Perfect for trying out our service',
    features: [
      '5 workflows per month',
      'Basic templates',
      'Community support',
    ],
    buttonText: 'Get started',
    buttonVariant: 'outlined' as const,
  },
  {
    title: 'Pro',
    price: '29',
    description: 'For power users and small teams',
    features: [
      'Unlimited workflows',
      'Advanced templates',
      'Priority support',
      'Custom integrations',
    ],
    buttonText: 'Start free trial',
    buttonVariant: 'contained' as const,
  },
  {
    title: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Custom workflow volume',
      'Dedicated support',
      'SLA guarantees',
      'Custom development',
    ],
    buttonText: 'Contact us',
    buttonVariant: 'outlined' as const,
  },
];

export default function LandingPage() {
  const featuresRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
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
              onClick={() => scrollToSection(featuresRef)}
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
              onClick={() => scrollToSection(pricingRef)}
            >
              Pricing
            </MuiLink>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ 
        py: { xs: 6, md: 8 },
        textAlign: 'center',
        background: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)'
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            Generate n8n Workflows with <span style={{ color: '#3b82f6' }}>AI</span>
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

      {/* Features Section */}
      <Box ref={featuresRef}>
        <Container sx={{ py: { xs: 4, md: 6 } }} maxWidth="lg">
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Why Choose AgentX?
          </Typography>
          <Typography variant="body1" textAlign="center" color="text.secondary" paragraph sx={{ fontSize: '1rem' }}>
            Everything you need to streamline your n8n workflow creation process.
          </Typography>
          <Grid container spacing={3} sx={{ mt: 3 }}>
            <Grid item xs={12} md={4}>
              <Card elevation={0} sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <Zap size={48} color="#3b82f6" style={{ margin: '0 auto' }} />
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontSize: '1.25rem' }}>
                    Instant Generation
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                    Get your n8n workflow template in seconds using advanced AI technology.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card elevation={0} sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <Clock size={48} color="#3b82f6" style={{ margin: '0 auto' }} />
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontSize: '1.25rem' }}>
                    Time Saving
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                    Skip the manual workflow creation process and focus on what matters.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card elevation={0} sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <Code size={48} color="#3b82f6" style={{ margin: '0 auto' }} />
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontSize: '1.25rem' }}>
                    Production Ready
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                    Generated workflows are ready to be imported into your n8n instance.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box ref={pricingRef} sx={{ 
        py: { xs: 4, md: 6 }, 
        bgcolor: 'background.default',
        mt: { xs: -2, md: -4 }
      }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Pricing
          </Typography>
          <Typography variant="body1" textAlign="center" color="text.secondary" paragraph sx={{ fontSize: '1rem' }}>
            Choose the plan that best fits your needs
          </Typography>
          <Grid container spacing={3} sx={{ mt: 3 }}>
            {pricingTiers.map((tier) => (
              <Grid item key={tier.title} xs={12} md={4}>
                <Card elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontSize: '1.25rem' }}>
                      {tier.title}
                    </Typography>
                    <Typography variant="h3" component="div" gutterBottom sx={{ fontSize: '2.5rem' }}>
                      ${tier.price}
                      {tier.price !== 'Custom' && <Typography variant="subtitle1" component="span" sx={{ fontSize: '0.9rem' }}>/month</Typography>}
                    </Typography>
                    <Typography color="text.secondary" paragraph sx={{ fontSize: '0.95rem' }}>
                      {tier.description}
                    </Typography>
                    <ul>
                      {tier.features.map((feature) => (
                        <Typography key={feature} component="li" sx={{ mt: 1, fontSize: '0.95rem' }}>
                          {feature}
                        </Typography>
                      ))}
                    </ul>
                  </CardContent>
                  <CardActions sx={{ p: 2 }}>
                    <Button
                      fullWidth
                      variant={tier.buttonVariant}
                      href={tier.title === 'Enterprise' ? '/contact' : '/signup'}
                    >
                      {tier.buttonText}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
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
                <MuiLink href="/terms" color="inherit" underline="hover" sx={{ fontSize: '1rem' }}>
                  Terms of Service
                </MuiLink>
                <MuiLink href="/privacy" color="inherit" underline="hover" sx={{ fontSize: '1rem' }}>
                  Privacy Policy
                </MuiLink>
                <MuiLink href="/disclaimer" color="inherit" underline="hover" sx={{ fontSize: '1rem' }}>
                  Disclaimer
                </MuiLink>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
                CONTACT
              </Typography>
              <Typography paragraph sx={{ fontSize: '1rem', lineHeight: 1.6, mb: 2 }}>
                Have questions or feedback? We'd love to hear from you.
              </Typography>
              <MuiLink href="mailto:support@agentx.biz" color="primary" sx={{ fontSize: '1rem', fontWeight: 500 }}>
                support@agentx.biz
              </MuiLink>
            </Grid>
          </Grid>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, fontSize: '0.9rem' }}>
            Made with ❤️ for the n8n community
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
