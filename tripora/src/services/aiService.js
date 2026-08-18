/**
 * AI Service – ready for future API integration
 * Replace sendMessage with calls to OpenAI, Gemini, or custom backend
 */

import { chatResponses } from '../data/mockData';

const AI_API_URL = import.meta.env.VITE_AI_API_URL || null;
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || null;

function matchResponse(message) {
  const lower = message.toLowerCase();

  if (lower.includes('chennai') && (lower.includes('place') || lower.includes('visit') || lower.includes('best') || lower.includes('attraction'))) {
    return chatResponses['best places in chennai'];
  }
  if (lower.includes('itinerary') || lower.includes('plan') || lower.includes('schedule') || lower.includes('one day') || lower.includes('1 day')) {
    return chatResponses['itinerary'];
  }
  if (lower.includes('restaurant') || lower.includes('food') || lower.includes('eat') || lower.includes('dining')) {
    return chatResponses['restaurants'];
  }
  if (lower.includes('best time') || lower.includes('when to visit') || lower.includes('weather')) {
    return chatResponses['best time'];
  }
  if (lower.includes('transport') || lower.includes('get around') || lower.includes('metro') || lower.includes('travel')) {
    return chatResponses['transport'];
  }

  return chatResponses['default'];
}

export async function sendMessage(message) {
  if (AI_API_URL && AI_API_KEY) {
    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) throw new Error('AI API request failed');
    const data = await response.json();
    return { text: data.reply || data.message || data.content, source: 'api' };
  }

  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));
  const matched = matchResponse(message);
  return { text: matched.text, source: 'mock' };
}

export function isAIConfigured() {
  return Boolean(AI_API_URL && AI_API_KEY);
}
