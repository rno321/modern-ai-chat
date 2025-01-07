import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!process.env.MODEL_ENDPOINT) {
      throw new Error('MODEL_ENDPOINT is not defined')
    }

    const response = await fetch(process.env.MODEL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: message
          }
        ]
      }),
    })

    if (!response.ok) {
      throw new Error(`Model API responded with status: ${response.status}`)
    }

    const data = await response.json()

    // Extract the message from the response
    // If data.output exists, use that, otherwise try other common formats
    const modelMessage = typeof data.output === 'string' 
      ? data.output 
      : data.output?.text || // Handle { output: { text: 'message' } }
        data.output?.content || // Handle { output: { content: 'message' } }
        (typeof data.output === 'object' ? JSON.stringify(data.output) : null) || // Handle object output
        data.message || 
        data.response || 
        data.content || 
        (typeof data === 'string' ? data : 'No valid response from model')

    return NextResponse.json({
      message: modelMessage
    })
  } catch (error) {
    console.error('Error processing chat message:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}
