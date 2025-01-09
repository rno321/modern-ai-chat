'use client';

import { Box, Container, Typography, Breadcrumbs, Link as MuiLink } from '@mui/material';
import NextLink from 'next/link';
import { useTheme } from 'next-themes';

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export default function PageHeader({ title, description, breadcrumbs }: PageHeaderProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Box
      sx={{
        py: 4,
        borderBottom: '1px solid',
        borderColor: resolvedTheme === 'light' ? 'grey.200' : 'grey.800',
        backgroundColor: resolvedTheme === 'light' ? 'grey.50' : 'grey.900',
      }}
    >
      <Container maxWidth="lg">
        {breadcrumbs && (
          <Breadcrumbs sx={{ mb: 2 }}>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return isLast ? (
                <Typography key={crumb.label} color="text.primary">
                  {crumb.label}
                </Typography>
              ) : (
                <MuiLink
                  key={crumb.label}
                  component={NextLink}
                  href={crumb.href || '#'}
                  sx={{
                    color: 'inherit',
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {crumb.label}
                </MuiLink>
              );
            })}
          </Breadcrumbs>
        )}
        <Typography variant="h4" component="h1" gutterBottom>
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" color="text.secondary">
            {description}
          </Typography>
        )}
      </Container>
    </Box>
  );
}
