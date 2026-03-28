import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { FASHION_ASSISTANT_PROMPT } from '@/ai/systemprompt';

export async function POST(request: NextRequest) {
    try {
        const { message } = await request.json();
        console.log('Received message:', message);

        if (!message) {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            console.log('OpenAI API key present:', !!process.env.OPENAI_API_KEY);

            return NextResponse.json(
                { error: 'OpenAI API key not configured' },
                { status: 500 }
            );
        }

        // Initialize OpenAI
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Create chat completion
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: FASHION_ASSISTANT_PROMPT + "\n\nUnderstood! I'm ready to help users find the perfect outfits from local Kanhangad stores. I'll keep my responses short, friendly, and always encourage in-store visits."
                },
                {
                    role: "user",
                    content: message
                }
            ],
            temperature: 0.7,
        });

        const text = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";

        return NextResponse.json({ response: text });
    } catch (error) {
        console.error('AI Chat error:', error);
        console.error('Error details:', {
            message: error instanceof Error ? error.message : 'Unknown error',
            name: error instanceof Error ? error.name : 'Unknown',
            apiKeyPresent: !!process.env.OPENAI_API_KEY
        });
        return NextResponse.json(
            {
                error: 'Failed to process message',
                details: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
