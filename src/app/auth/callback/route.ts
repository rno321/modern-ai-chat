import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

/**
 * Handle OAuth callback and code exchange
 * This route is called by Supabase Auth after a user signs in with a provider (GitHub, Google, etc.)
 * or completes email verification
 * 
 * Cookie Management:
 * - sb-session.0: Contains user metadata and provider information
 *   - User profile data
 *   - Provider details (e.g., GitHub)
 *   - Timestamps (last sign in, created at)
 * 
 * - sb-session.1: Contains authentication data (base64 encoded)
 *   - Access token (JWT)
 *   - Refresh token
 *   - Token expiration
 *   - Detailed user object
 * 
 * The session is split into two cookies to:
 * 1. Work around browser cookie size limits (4KB per cookie)
 * 2. Separate user data (.0) from auth tokens (.1)
 * 3. Optimize token refresh operations
 */
export async function GET(request: Request) {
  // Parse the callback URL and extract the auth code and return path
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const returnTo = requestUrl.searchParams.get('returnTo') || '/generator';

  if (code) {
    // Log debug information
    console.log('Callback Request URL:', request.url);
    console.log('Code:', code);
    console.log('ReturnTo:', returnTo);

    // Get cookie store instance to handle session cookies
    const cookieStore = cookies();

    // Initialize Supabase client with cookie handling for SSR
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          /**
           * Get a cookie from the cookie store
           * Retrieves either .0 (user data) or .1 (auth tokens) part of the session
           * Both parts are needed for a complete authenticated session
           */
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          /**
           * Set a cookie in the cookie store
           * Called when:
           * 1. Setting initial split session (.0 and .1)
           * 2. Refreshing the auth token (updates .1)
           * 
           * Cookie options:
           * - httpOnly: true (prevents JavaScript access)
           * - secure: true in production (requires HTTPS)
           * - sameSite: 'lax' (CSRF protection)
           * - maxAge: based on token expiration
           */
          set(name: string, value: string, options: any) {
            try {
              cookieStore.set(name, value, options);
            } catch (error) {
              // Handle cookie errors in development
            }
          },
          /**
           * Remove a cookie from the cookie store
           * Called during:
           * 1. Sign out (removes both .0 and .1)
           * 2. Session invalidation
           */
          remove(name: string, options: any) {
            try {
              cookieStore.delete({ name, ...options });
            } catch (error) {
              // Handle cookie errors in development
            }
          },
        },
      }
    );

    // Exchange the temporary code for a session
    // This will automatically set up both .0 and .1 session cookies
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    console.log('Exchange Error:', error);

    if (!error) {
      // Get the base URL from environment or fallback to request origin
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || requestUrl.origin;
      
      // Ensure returnTo starts with a forward slash for proper URL construction
      const sanitizedReturnTo = returnTo.startsWith('/') ? returnTo : `/${returnTo}`;
      
      console.log('Base URL:', baseUrl);
      console.log('Sanitized ReturnTo:', sanitizedReturnTo);
      
      // Construct the full redirect URL using the base URL
      // This ensures we redirect to the correct domain in production
      const redirectUrl = new URL(sanitizedReturnTo, baseUrl);
      return NextResponse.redirect(redirectUrl);
    }
  }

  // If something goes wrong (no code, error exchanging code),
  // redirect to home page using the correct base URL
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || requestUrl.origin;
  return NextResponse.redirect(new URL('/', baseUrl));
}
