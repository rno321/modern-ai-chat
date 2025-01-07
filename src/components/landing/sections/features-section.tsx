'use client';

import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { Zap, Clock, Code } from 'lucide-react';
import { forwardRef } from 'react';

const FeaturesSection = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <Box ref={ref}>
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
  );
});

FeaturesSection.displayName = 'FeaturesSection';

export default FeaturesSection;
