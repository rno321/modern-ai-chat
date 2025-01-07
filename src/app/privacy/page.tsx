'use client';

import { Container, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Privacy Policy
        </Typography>
        <Button component={Link} href="/" variant="text" sx={{ mb: 4 }}>
          ← Back to Home
        </Button>
      </Box>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        1. Information Collection
      </Typography>
      <Typography variant="body1" paragraph>
        We collect and store information to provide and improve our workflow generation service. This includes your workflow prompts, generated workflows, chat histories, and interaction data with our platform.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        2. Use of Information
      </Typography>
      <Typography variant="body1" paragraph>
        Your workflow prompts and chat histories are used for multiple purposes:
      </Typography>
      <Typography component="ul" sx={{ pl: 3, mb: 2 }}>
        <Typography component="li" sx={{ mb: 1 }}>
          Generating n8n workflows tailored to your needs
        </Typography>
        <Typography component="li" sx={{ mb: 1 }}>
          Training and improving our AI models
        </Typography>
        <Typography component="li" sx={{ mb: 1 }}>
          Enhancing the quality and accuracy of our service
        </Typography>
        <Typography component="li" sx={{ mb: 1 }}>
          Analyzing usage patterns to develop new features
        </Typography>
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        3. Data Storage and Processing
      </Typography>
      <Typography variant="body1" paragraph>
        We retain your prompts, workflows, and chat histories to continuously improve our service. This data is processed in accordance with industry standards and may be used to train our AI models. While we prioritize data security, please ensure no sensitive information is included in your prompts or conversations.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        4. Third-Party Services
      </Typography>
      <Typography variant="body1" paragraph>
        Our service integrates with third-party services, including AI and machine learning platforms. Your interaction data may be shared with these services to improve our AI models and enhance your experience.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        5. Updates
      </Typography>
      <Typography variant="body1" paragraph>
        We may update this privacy policy as our services evolve. Continued use of our service indicates acceptance of any changes. We will notify users of significant changes to our data collection practices.
      </Typography>
    </Container>
  );
}
