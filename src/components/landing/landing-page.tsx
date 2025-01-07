'use client';

import { Box } from '@mui/material';
import { useRef } from 'react';
import LandingHeader from './landing-header';
import LandingFooter from './landing-footer';
import HeroSection from './sections/hero-section';
import FeaturesSection from './sections/features-section';
import PricingSection from './sections/pricing-section';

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
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <LandingHeader 
        onFeatureClick={() => scrollToSection(featuresRef)}
        onPricingClick={() => scrollToSection(pricingRef)}
      />
      <HeroSection />
      <FeaturesSection ref={featuresRef} />
      <PricingSection ref={pricingRef} pricingTiers={pricingTiers} />
      <LandingFooter />
    </Box>
  );
}
