import { NextResponse } from 'next/server';
import { askAIFashionStylist } from '@/lib/ai';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    if (!prompt) {
      return NextResponse.json({ success: false, reply: 'How can I assist you with your ZEBQUIL fashion experience today?' });
    }

    const reply = await askAIFashionStylist(prompt);
    return NextResponse.json({ success: true, reply });
  } catch (err: any) {
    return NextResponse.json({ success: false, reply: 'Thank you for reaching out to ZEBQUIL Concierge. Please try again shortly.' });
  }
}
