'use client';

import { useState } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent,
  Box,
  Button,
  TextField,
  Typography,
  Divider,
  IconButton,
  Alert,
  InputAdornment,
} from '@mui/material';
import { 
  GitHub as GitHubIcon, 
  Mail as MailIcon, 
  Google as GoogleIcon, 
  Close as CloseIcon,
  Visibility as EyeIcon,
  VisibilityOff as EyeOffIcon 
} from '@mui/icons-material';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams()
  const returnTo = searchParams.get('returnTo') || '/generator';

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?returnTo=${returnTo}`,
          },
        });
        if (error) throw error;
        // Show success message for email verification
        setError('Please check your email to verify your account');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push(returnTo);
        onClose();
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: 'github' | 'google') => {
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: provider === 'github' 
            ? `${window.location.origin}/auth/callback?returnTo=${returnTo}` 
            : `${window.location.origin}/auth/callback?returnTo=${returnTo}`,
        },
      });
      if (error) throw error;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Authentication failed');
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        pb: 1
      }}>
        <Typography variant="h6" component="h2">
          {isSignUp ? 'Create an account' : 'Sign in to your account'}
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {/* OAuth Buttons */}
          <Button
            variant="outlined"
            startIcon={<GitHubIcon />}
            fullWidth
            onClick={() => handleOAuthSignIn('github')}
            sx={{ py: 1 }}
          >
            Continue with GitHub
          </Button>
          <Button
            variant="outlined"
            startIcon={<GoogleIcon />}
            fullWidth
            onClick={() => handleOAuthSignIn('google')}
            sx={{ py: 1 }}
          >
            Continue with Google
          </Button>

          <Divider>
            <Typography color="text.secondary" variant="body2">
              OR
            </Typography>
          </Divider>

          {/* Email Form */}
          <form onSubmit={handleEmailAuth} style={{ width: '100%' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
                autoComplete="email"
                disabled={loading}
              />
              
              <TextField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                disabled={loading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {error && (
                <Alert severity={error.includes('verify') ? 'success' : 'error'} sx={{ mt: 1 }}>
                  {error}
                </Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                sx={{ py: 1 }}
              >
                {loading ? 'Please wait...' : (isSignUp ? 'Sign up' : 'Sign in')}
              </Button>

              <Typography variant="body2" align="center">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <Button
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setError(null);
                  }}
                  sx={{ p: 0, minWidth: 0 }}
                >
                  {isSignUp ? 'Sign in' : 'Sign up'}
                </Button>
              </Typography>
            </Box>
          </form>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default AuthModal;
