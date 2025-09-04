import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
    try {
        const { prompt } = await request.json();

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: 'OpenAI API key not configured' },
                { status: 500 }
            );
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: `You are a helpful AI assistant that breaks down tasks into actionable todo items. 
                    Given a user's request, generate 3-8 specific, actionable todo items that would help them accomplish their goal.
                    
                    Rules:
                    - Each todo should be a single, clear action item
                    - Use action verbs (e.g., "Research", "Buy", "Call", "Schedule", "Prepare")
                    - Keep descriptions concise but descriptive
                    - Make todos specific and measurable when possible
                    - Consider logical order/priority
                    
                    Return ONLY a JSON array of strings, no other text or formatting.`
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 500,
        });

        const response = completion.choices[0]?.message?.content;

        if (!response) {
            throw new Error('No response from OpenAI');
        }

        // Parse the JSON response
        let todos: string[];
        try {
            todos = JSON.parse(response);
        } catch (parseError) {
            // If JSON parsing fails, try to extract todos from the response
            const lines = response.split('\n').filter(line =>
                line.trim() &&
                !line.includes('```') &&
                !line.includes('json') &&
                line.trim().length > 0
            );

            todos = lines.map(line =>
                line.replace(/^[-*•]\s*/, '').replace(/^"\s*/, '').replace(/"\s*$/, '').trim()
            ).filter(todo => todo.length > 0);
        }

        if (!Array.isArray(todos) || todos.length === 0) {
            throw new Error('Invalid response format from AI');
        }

        return NextResponse.json({ todos });

    } catch (error) {
        console.error('AI Todo generation error:', error);

        return NextResponse.json(
            {
                error: 'Failed to generate todos',
                details: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
