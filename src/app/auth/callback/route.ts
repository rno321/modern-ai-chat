import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const returnTo = requestUrl.searchParams.get('returnTo') || '/generator';

  if (code) {
    const cookieStore = cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            try {
              cookieStore.set(name, value, options);
            } catch (error) {
              // Handle cookie errors in development
            }
          },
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

    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Get the base URL from the request
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || requestUrl.origin;
      
      // Ensure returnTo starts with a forward slash
      const sanitizedReturnTo = returnTo.startsWith('/') ? returnTo : `/${returnTo}`;
      
      // Construct the full URL using the base URL
      const redirectUrl = new URL(sanitizedReturnTo, baseUrl);
      return NextResponse.redirect(redirectUrl);
    }
  }

  // Return to home page if something goes wrong
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || requestUrl.origin;
  return NextResponse.redirect(new URL('/', baseUrl));
}
