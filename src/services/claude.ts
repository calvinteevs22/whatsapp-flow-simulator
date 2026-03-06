import type { Message } from '../types';

const SYSTEM_PROMPT = `You are a WhatsApp Business messaging expert. You generate realistic WhatsApp conversation flows for business presentations and demos.

IMPORTANT RULES:
1. Output ONLY a valid JSON array of Message objects. No markdown, no explanation, just JSON.
2. Each message must follow this exact TypeScript interface:
{
  id: string (use any unique string like "msg1", "msg2"),
  sender: "business" | "user",
  type: "text" | "image" | "video" | "document" | "interactive",
  content: string (the message body text - use WhatsApp formatting: *bold*, _italic_, ~strikethrough~),
  header?: string (optional header text for business messages),
  footer?: string (optional footer text),
  timestamp?: string (e.g. "10:30"),
  buttons?: Array<{id: string, type: "quick_reply" | "cta_url" | "cta_phone", label: string, value?: string}> (max 3 buttons),
  listSections?: Array<{title: string, items: Array<{id: string, title: string, description?: string}>}>,
  listButtonLabel?: string
}

3. WhatsApp Template Categories:
   - MARKETING: Promotional content, product launches, sales, offers. Can include images and rich media.
   - UTILITY: Transactional updates like order confirmations, shipping, appointments, alerts. Informational.
   - AUTHENTICATION: OTP codes, login verification, 2FA. Short and security-focused.

4. Interactive Message Constraints:
   - Maximum 3 buttons per message
   - Quick reply buttons are short text (max 20 chars)
   - CTA buttons need a URL or phone number in the value field
   - List messages have sections with items (title + optional description)

5. Make conversations realistic:
   - Use appropriate emojis (but don't overdo it)
   - Include realistic business details (prices, order numbers, dates)
   - Show natural conversation flow (business message → user reply → business follow-up)
   - Include WhatsApp formatting: *bold* for emphasis, line breaks for readability

6. For the specified industry, use relevant terminology, products, and scenarios.

7. Generate 3-6 messages for a natural conversational flow.`;

interface GenerateFlowOptions {
  prompt: string;
  apiKey: string;
}

export async function generateFlow({ prompt, apiKey }: GenerateFlowOptions): Promise<Message[]> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  const text = data.content[0]?.text || '[]';

  // Extract JSON from the response (handle potential markdown wrapping)
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error('Failed to parse AI response as JSON array');
  }

  const messages: Message[] = JSON.parse(jsonMatch[0]);

  // Ensure each message has a proper id
  return messages.map((msg: Message, idx: number) => ({
    ...msg,
    id: crypto.randomUUID(),
    timestamp: msg.timestamp || new Date(Date.now() + idx * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));
}
