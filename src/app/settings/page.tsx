'use client';

import { useState } from 'react';
import { 
  Container, 
  Box, 
  Card, 
  CardContent,
  Typography,
  Switch,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Alert,
} from '@mui/material';
import PageHeader from '@/components/shared/page-header';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/auth-context';

export default function SettingsPage() {
  const { user } = useAuth();
  const [emailNotifications, setEmailNotifications] = useState(
    user?.user_metadata?.email_notifications ?? true
  );
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleNotificationChange = async () => {
    try {
      const { error } = await supabase.auth.updateUser({
        data: { email_notifications: !emailNotifications },
      });

      if (error) throw error;

      setEmailNotifications(!emailNotifications);
      setMessage({ type: 'success', text: 'Notification preferences updated' });
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'Failed to update preferences' 
      });
    }
  };

  return (
    <>
      <PageHeader
        title="Settings"
        description="Customize your application preferences"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Settings' },
        ]}
      />

      <Container maxWidth="md" sx={{ py: 4 }}>
        {message && (
          <Alert 
            severity={message.type} 
            sx={{ mb: 3 }}
            onClose={() => setMessage(null)}
          >
            {message.text}
          </Alert>
        )}

        <Card sx={{ 
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: (theme) => theme.shadows[1]
        }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Notifications
            </Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="Email Notifications" 
                  secondary="Receive updates and notifications via email"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={emailNotifications}
                    onChange={handleNotificationChange}
                  />
                </ListItemSecondaryAction>
              </ListItem>
            </List>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              Account Information
            </Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="Account Type" 
                  secondary={user?.app_metadata?.provider || 'Email'}
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Member Since" 
                  secondary={new Date(user?.created_at || '').toLocaleDateString()}
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
