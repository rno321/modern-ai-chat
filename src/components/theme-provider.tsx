'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  // Create MUI themes
  const lightTheme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#3b82f6', // Blue
      },
      background: {
        default: '#ffffff',
        paper: '#ffffff',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
          },
        },
      },
    },
  });

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#60a5fa', // Lighter blue
      },
      background: {
        default: '#0f172a', // Deep blue
        paper: '#1e293b', // Slate blue
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
          },
        },
      },
    },
  });

  // Handle hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ColorSchemeScript />
      <MUIThemeWrapper lightTheme={lightTheme} darkTheme={darkTheme}>
        {children}
      </MUIThemeWrapper>
    </NextThemesProvider>
  );
}

// Prevent flash of wrong theme
function ColorSchemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            function getTheme() {
              const stored = localStorage.getItem('theme');
              if (stored === 'light' || stored === 'dark') return stored;
              
              const system = window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light';
              return system;
            }
            
            document.documentElement.setAttribute('data-theme', getTheme());
          })()
        `,
      }}
    />
  );
}

// Handle MUI theme switching
function MUIThemeWrapper({ 
  children, 
  lightTheme, 
  darkTheme 
}: { 
  children: React.ReactNode;
  lightTheme: ReturnType<typeof createTheme>;
  darkTheme: ReturnType<typeof createTheme>;
}) {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === 'dark' ? darkTheme : lightTheme;

  return (
    <MUIThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MUIThemeProvider>
  );
}
