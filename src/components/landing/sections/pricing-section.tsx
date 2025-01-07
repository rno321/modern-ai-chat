'use client';

import { Box, Button, Container, Grid, Typography, Card, CardContent, CardActions } from '@mui/material';
import { forwardRef } from 'react';

interface PricingSectionProps {
  pricingTiers: Array<{
    title: string;
    price: string;
    description: string;
    features: string[];
    buttonText: string;
    buttonVariant: 'outlined' | 'contained';
  }>;
}

const PricingSection = forwardRef<HTMLDivElement, PricingSectionProps>(({ pricingTiers }, ref) => {
  return (
    <Box ref={ref} sx={{ 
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
  );
});

PricingSection.displayName = 'PricingSection';

export default PricingSection;
