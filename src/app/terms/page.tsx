'use client';

import { Container, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';

export default function TermsOfService() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Terms of Service
        </Typography>
        <Button component={Link} href="/" variant="text" sx={{ mb: 4 }}>
          ← Back to Home
        </Button>
      </Box>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        1. Acceptance of Terms
      </Typography>
      <Typography variant="body1" paragraph>
        By accessing and using AgentX, you agree to be bound by these Terms of Service.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        2. Use of Service
      </Typography>
      <Typography variant="body1" paragraph>
        AgentX provides AI-powered workflow generation for n8n. You agree to use this service only for lawful purposes and in accordance with these terms.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        3. Generated Content
      </Typography>
      <Typography variant="body1" paragraph>
        Workflows generated through our service are provided as-is. You are responsible for reviewing, testing, and ensuring their suitability for your use case.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        4. Limitations of Liability
      </Typography>
      <Typography variant="body1" paragraph>
        AgentX is not liable for any damages or losses resulting from your use of generated workflows or our service.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        5. Modifications
      </Typography>
      <Typography variant="body1" paragraph>
        We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of modified terms.
      </Typography>
    </Container>
  );
}
