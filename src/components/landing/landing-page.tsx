'use client';

import { Box } from '@mui/material';
import LandingHeader from './landing-header';
import LandingFooter from './landing-footer';
import HeroSection from './sections/hero-section';
import FeaturesSection from './sections/features-section';
import PricingSection from './sections/pricing-section';

const pricingTiers = [
  {
    title: 'Basic',
    price: '20',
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
    price: '40',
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
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <LandingHeader />
      <HeroSection />
      <FeaturesSection />
      <PricingSection pricingTiers={pricingTiers} />
      <LandingFooter />
    </Box>
  );
}
