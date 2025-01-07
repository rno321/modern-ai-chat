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
        default: 'rgb(248, 250, 252)', // Matches CSS variables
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
        main: '#60a5fa', // Lighter blue for dark mode
      },
      background: {
        default: 'rgb(17, 24, 39)', // Matches CSS variables
        paper: '#1f2937',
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
