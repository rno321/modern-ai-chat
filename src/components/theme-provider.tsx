'use client';

import { ThemeProvider as NextThemeProvider, useTheme } from 'next-themes'
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { useState, useEffect } from 'react';

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const theme = createTheme({
    palette: {
      mode: resolvedTheme as 'light' | 'dark',
      primary: {
        main: '#3b82f6',
        light: '#60a5fa',
        dark: '#2563eb',
        ...(resolvedTheme === 'dark' && {
          main: '#60a5fa',
        }),
      },
      background: {
        default: resolvedTheme === 'light' ? '#f8fafc' : '#111827',
        paper: resolvedTheme === 'light' ? '#ffffff' : '#1f2937',
      },
      text: {
        primary: resolvedTheme === 'light' ? '#1f2937' : '#f3f4f6',
        secondary: resolvedTheme === 'light' ? '#4b5563' : '#9ca3af',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 8,
            },
          },
        },
      },
    },
  });

  if (!mounted) {
    return null;
  }

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ThemeWrapper>{children}</ThemeWrapper>
    </NextThemeProvider>
  );
}
