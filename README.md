# Modern AI Chat

A modern, sleek AI chatbot interface built with Next.js, Material UI, and Anthropic AI.

## Features

- Clean and modern UI design
- Real-time chat with AI powered by Anthropic
- Chat history persistence with Supabase
- Responsive design for all devices
- Dark mode by default
- TypeScript for type safety

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Material UI
- Tailwind CSS
- Supabase
- Anthropic AI SDK
- Lucide React Icons

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with your API keys:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ANTHROPIC_API_KEY=your_anthropic_api_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/src/app` - Next.js app router pages and layouts
- `/src/components` - React components
- `/src/lib` - Utility functions and configurations
- `/src/types` - TypeScript type definitions
- `/src/styles` - Global styles and theme configuration
