import { GoogleGenAI } from '@google/genai';

// Always create a fresh instance using the current env var (supports hot .env reload)
const getAi = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

/**
 * Analyzes the text of a memory and returns an emotion word.
 */
export async function analyzeEmotion(text: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('[AI] No GEMINI_API_KEY set, skipping emotion analysis.');
    return 'Neutral';
  }

  try {
    const ai = getAi();
    const prompt = `Analyze the following memory description and classify its core emotion in one single descriptive word (e.g., Joyful, Melancholic, Peaceful, Adventurous, Anxious, Hopeful, Nostalgic, Vibrant). Only respond with the single word, nothing else. Memory: "${text}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.3,
        maxOutputTokens: 10,
      }
    });

    const raw = response.text?.trim() || 'Neutral';
    const emotion = raw.split(/[^a-zA-Z]/)[0] || 'Neutral';
    console.log(`[AI] Emotion detected: "${emotion}" for text: "${text.substring(0, 60)}..."`);
    return emotion;
  } catch (error: any) {
    console.error('[AI] Error analyzing emotion:', error?.message || error);
    return 'Neutral';
  }
}

/**
 * Generates a predicted future memory based on past/present memories.
 */
export async function generateFuturePrediction(recentMemories: any[]): Promise<any | null> {
  if (!process.env.GEMINI_API_KEY || recentMemories.length === 0) {
    return null;
  }

  try {
    const ai = getAi();
    const memoriesText = recentMemories
      .map(m => `Title: ${m.title}, Description: ${m.description}, Emotion: ${m.emotion || 'none'}`)
      .join('\n');

    const prompt = `You are a creative AI predicting a future memory based on the user's past experiences.
Past Experiences:
${memoriesText}

Based on these themes, generate a plausible, slightly poetic "future memory" the user might have in 1-5 years.
Output ONLY raw JSON (no markdown, no backticks) with these exact fields:
{
  "title": "short catchy title",
  "description": "1-2 sentence description",
  "longDescription": "3-4 sentence narrative",
  "tags": ["tag1", "tag2"],
  "resonance": "single emotion word",
  "date": "future year like 2028"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { temperature: 0.8 }
    });

    let jsonStr = (response.text || '').trim();
    // Strip markdown fences if present
    jsonStr = jsonStr.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

    const parsed = JSON.parse(jsonStr);
    console.log(`[AI] Future prediction generated: "${parsed.title}"`);

    return {
      title: parsed.title,
      description: parsed.description,
      longDescription: parsed.longDescription,
      tags: parsed.tags || ['Future'],
      resonance: parsed.resonance || 'Hopeful',
      date: parsed.date || 'FUTURE',
      type: 'future',
      isFuturePrediction: true,
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      fidelity: 'AI Generated Stream',
      synchronization: 'Predictive Sync',
      probability: Math.floor(Math.random() * 30 + 60) + '%'
    };
  } catch (error: any) {
    console.error('[AI] Error generating prediction:', error?.message || error);
    return null;
  }
}
