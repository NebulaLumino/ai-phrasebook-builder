import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { country, context, proficiency } = await req.json();
    const prompt = `You are a language learning expert specializing in practical travel communication. Build a phrasebook for ${country}.

Context: ${context}
Proficiency Level: ${proficiency}

Please provide:
1. Top 20 essential phrases for ${context} situations in ${country}
2. Each phrase should include: English, Local language translation, Phonetic pronunciation, Usage context
3. Common mistakes tourists make with these phrases
4. Cultural notes about communication style in ${country} for ${context}
5. Numbers, currency phrases, and basic courtesies
6. Emergency phrases every traveler must know
7. Body language and gesture notes (what's normal vs offensive)
8. How to ask for help or clarification

Format with clear sections, tables where helpful, and make it practical for a ${proficiency}-level traveler.`;

    const { default: OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
