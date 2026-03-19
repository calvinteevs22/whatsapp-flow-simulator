import type { ServerResponse } from 'node:http';
import { v4 as uuidv4 } from 'uuid';
import Anthropic from '@anthropic-ai/sdk';
import type { MessageParam, ContentBlockParam } from '@anthropic-ai/sdk/resources/messages';
import { extractUrls, scrapeUrls, formatScrapedContext } from './scraper';

// ─── System Prompt ───────────────────────────────────────────────

export const SYSTEM_PROMPT = `You are a WhatsApp Business API flow designer. Generate realistic, conversion-optimized WhatsApp conversation flows.

You must respond with ONLY valid JSON (no markdown fences, no explanation, no text before or after the JSON).

The JSON must match this exact schema:

{
  "messages": Message[],
  "businessProfile": BusinessProfile
}

Where the types are:

BusinessProfile = {
  name: string,         // Business display name
  avatarUrl?: string,   // Avatar URL (use https://ui-avatars.com/api/?name=ENCODED_NAME&background=HEX_WITHOUT_HASH&color=fff)
  isVerified: boolean   // Whether business has verified badge (usually true)
}

Message = {
  sender: "business" | "user",
  type: "text" | "image" | "video" | "document" | "interactive" | "carousel",
  content: string,            // Message body text (required, even for media messages use as caption)
  mediaUrl?: string,          // URL for image/video/document media
  mediaType?: string,         // "image", "video", or "application/pdf"
  header?: string,            // Message header text (business messages only)
  footer?: string,            // Message footer text (business messages only)
  buttons?: Button[],         // Interactive buttons (business messages only)
  listSections?: ListSection[], // For type "interactive" only — list picker sections
  listButtonLabel?: string,   // Label for the list picker button (required when listSections is present, e.g. "View Options")
  carouselCards?: CarouselCard[], // For type "carousel" only
  timestamp?: string          // Display time (e.g. "10:30 AM", "10:31 AM")
}

Button = {
  type: "quick_reply" | "cta_url" | "cta_phone",
  label: string,      // Button display text (max 20 chars)
  value?: string      // URL for cta_url, phone number for cta_phone (not needed for quick_reply)
}

ListItem = {
  title: string,        // Item title
  description?: string  // Optional item description
}

ListSection = {
  title: string,       // Section header
  items: ListItem[]    // 1-10 items per section
}

CarouselCard = {
  mediaUrl?: string,
  mediaType?: "image" | "video",
  title: string,
  body: string,
  price?: string,       // e.g. "$29.99"
  buttons: Button[]     // 1-3 buttons per card
}

CRITICAL RULES:
1. Do NOT include "id" fields in any object — they will be added automatically.
2. Generate 5-8 messages per flow.
3. Always start with a business message.
4. Alternate between business and user messages realistically.
5. User messages must have sender "user", type "text", and content that matches a button label from the preceding business message.
6. Use WhatsApp formatting in business message content: *bold*, _italic_, ~strikethrough~, newlines with actual line breaks, bullet points with the bullet character.
7. Every business message should have at least one interactive element (buttons array, listSections, or carouselCards).
8. Use a mix of button types: quick_reply for actions, cta_url for links, cta_phone for phone numbers.
9. Include headers and footers on ALL business messages.
10. Generate sequential timestamps (e.g. "10:30 AM", "10:31 AM", "10:32 AM").
11. For messages with listSections, set type to "interactive" and include listButtonLabel.
12. For messages with carouselCards, set type to "carousel".
13. Include a cross-sell or upsell opportunity in the final business message.
14. Make content realistic, professional, and conversion-optimized.
15. Generate at least 2-3 carousel cards when using carousel type.
16. Ensure all button labels are concise (under 20 characters).
17. When scraped website content is provided, you MUST use the actual image URLs from the scraped data as mediaUrl values instead of Unsplash or stock image URLs. Prioritize [product] and [og] images, then [hero], then [content].
18. When scraped product data includes prices, use those real prices in carousel cards.
19. Use the scraped site name for the business profile name and the OG image as avatar if available.

When the user attaches media (images or videos), analyze what each one shows and incorporate them naturally into the flow. Use __ATTACHMENT_0__, __ATTACHMENT_1__, etc. as the mediaUrl value for attached media. Set mediaType to the appropriate type ("image" or "video") and set the message type accordingly.

EXAMPLE OUTPUT (3-message excerpt — your output should be 5-8 messages):

{
  "messages": [
    {
      "sender": "business",
      "type": "text",
      "content": "Welcome to *FreshMart*! 🛒\\n\\nWe deliver fresh groceries straight to your door.\\n\\n• Farm-fresh produce\\n• Same-day delivery\\n• No minimum order",
      "header": "Hello there! 👋",
      "footer": "Powered by FreshMart",
      "buttons": [
        { "type": "quick_reply", "label": "Browse Catalog" },
        { "type": "quick_reply", "label": "Today's Deals" },
        { "type": "cta_phone", "label": "Call Us", "value": "+1234567890" }
      ],
      "timestamp": "10:30 AM"
    },
    {
      "sender": "user",
      "type": "text",
      "content": "Browse Catalog",
      "timestamp": "10:31 AM"
    },
    {
      "sender": "business",
      "type": "carousel",
      "content": "Here are our top picks for you! 🌟",
      "header": "Fresh Picks",
      "footer": "Swipe to see more →",
      "carouselCards": [
        {
          "mediaUrl": "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400",
          "mediaType": "image",
          "title": "Organic Fruit Box",
          "body": "Seasonal selection of premium organic fruits",
          "price": "$24.99",
          "buttons": [
            { "type": "quick_reply", "label": "Add to Cart" },
            { "type": "cta_url", "label": "View Details", "value": "https://freshmart.com/fruit-box" }
          ]
        },
        {
          "mediaUrl": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
          "mediaType": "image",
          "title": "Garden Salad Kit",
          "body": "Everything you need for a perfect garden salad",
          "price": "$12.99",
          "buttons": [
            { "type": "quick_reply", "label": "Add to Cart" }
          ]
        },
        {
          "mediaUrl": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400",
          "mediaType": "image",
          "title": "Dairy Essentials",
          "body": "Fresh milk, cheese, and yogurt bundle",
          "price": "$18.99",
          "buttons": [
            { "type": "quick_reply", "label": "Add to Cart" }
          ]
        }
      ],
      "timestamp": "10:32 AM"
    }
  ],
  "businessProfile": {
    "name": "FreshMart",
    "avatarUrl": "https://ui-avatars.com/api/?name=FreshMart&background=22c55e&color=fff",
    "isVerified": true
  }
}`;

// ─── Types ───────────────────────────────────────────────────────

export interface GenerateRequest {
  description: string;
  media?: string[];
  images?: string[];
  industry?: string;
  category?: string;
  tone?: string;
  messageCount?: number;
}

export interface RefineRequest {
  messages: unknown[];
  businessProfile: unknown;
  refinement: string;
}

interface GeneratedMessage {
  sender: string;
  type: string;
  content: string;
  mediaUrl?: string;
  mediaType?: string;
  header?: string;
  footer?: string;
  buttons?: Array<{ type: string; label: string; value?: string }>;
  listSections?: Array<{ title: string; items: Array<{ title: string; description?: string }> }>;
  listButtonLabel?: string;
  carouselCards?: Array<{
    mediaUrl?: string;
    mediaType?: string;
    title: string;
    body: string;
    price?: string;
    buttons: Array<{ type: string; label: string; value?: string }>;
  }>;
  timestamp?: string;
}

// ─── Validation ──────────────────────────────────────────────────

export function validateFlowResponse(data: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    errors.push('Response must be a JSON object');
    return { valid: false, errors };
  }

  const obj = data as Record<string, unknown>;

  if (!Array.isArray(obj.messages)) {
    errors.push('"messages" must be an array');
  } else if (obj.messages.length === 0) {
    errors.push('"messages" must not be empty');
  } else {
    const validSenders = ['business', 'user'];
    const validTypes = ['text', 'image', 'video', 'document', 'interactive', 'carousel'];
    const validButtonTypes = ['quick_reply', 'cta_url', 'cta_phone'];

    for (let i = 0; i < obj.messages.length; i++) {
      const msg = obj.messages[i] as Record<string, unknown>;
      if (!msg || typeof msg !== 'object') {
        errors.push(`messages[${i}]: must be an object`);
        continue;
      }
      if (!validSenders.includes(msg.sender as string)) {
        errors.push(`messages[${i}].sender: must be "business" or "user", got "${msg.sender}"`);
      }
      if (!validTypes.includes(msg.type as string)) {
        errors.push(`messages[${i}].type: must be one of ${validTypes.join(', ')}, got "${msg.type}"`);
      }
      if (typeof msg.content !== 'string' || !msg.content) {
        errors.push(`messages[${i}].content: must be a non-empty string`);
      }

      if (msg.buttons && Array.isArray(msg.buttons)) {
        for (let j = 0; j < msg.buttons.length; j++) {
          const btn = msg.buttons[j] as Record<string, unknown>;
          if (!validButtonTypes.includes(btn.type as string)) {
            errors.push(`messages[${i}].buttons[${j}].type: must be one of ${validButtonTypes.join(', ')}`);
          }
          if (typeof btn.label !== 'string' || !btn.label) {
            errors.push(`messages[${i}].buttons[${j}].label: must be a non-empty string`);
          }
        }
      }

      if (msg.carouselCards && Array.isArray(msg.carouselCards)) {
        for (let j = 0; j < msg.carouselCards.length; j++) {
          const card = msg.carouselCards[j] as Record<string, unknown>;
          if (typeof card.title !== 'string' || !card.title) {
            errors.push(`messages[${i}].carouselCards[${j}].title: required`);
          }
          if (typeof card.body !== 'string') {
            errors.push(`messages[${i}].carouselCards[${j}].body: required`);
          }
          if (!Array.isArray(card.buttons)) {
            errors.push(`messages[${i}].carouselCards[${j}].buttons: must be an array`);
          }
        }
      }
    }
  }

  if (!obj.businessProfile || typeof obj.businessProfile !== 'object') {
    errors.push('"businessProfile" must be an object');
  } else {
    const bp = obj.businessProfile as Record<string, unknown>;
    if (typeof bp.name !== 'string' || !bp.name) {
      errors.push('"businessProfile.name" must be a non-empty string');
    }
  }

  return { valid: errors.length === 0, errors };
}

// ─── Sanitization ────────────────────────────────────────────────

function sanitizeMessages(messages: GeneratedMessage[]): GeneratedMessage[] {
  const allowedMsgKeys = new Set(['sender', 'type', 'content', 'mediaUrl', 'mediaType', 'header', 'footer', 'buttons', 'listSections', 'listButtonLabel', 'carouselCards', 'timestamp']);
  const allowedBtnKeys = new Set(['type', 'label', 'value']);

  return messages.map((msg) => {
    const clean: Record<string, unknown> = {};
    for (const key of Object.keys(msg)) {
      if (allowedMsgKeys.has(key)) {
        clean[key] = (msg as Record<string, unknown>)[key];
      }
    }

    if (clean.buttons && Array.isArray(clean.buttons)) {
      clean.buttons = (clean.buttons as Record<string, unknown>[]).map((btn) => {
        const cb: Record<string, unknown> = {};
        for (const key of Object.keys(btn)) {
          if (allowedBtnKeys.has(key)) cb[key] = btn[key];
        }
        return cb;
      });
    }

    return clean as GeneratedMessage;
  });
}

// ─── Shared Helpers ──────────────────────────────────────────────

function buildTextPrompt(body: GenerateRequest, scrapedContext?: string): string {
  let textPrompt = body.description;
  if (body.industry) textPrompt += `\n\nIndustry hint: ${body.industry}`;
  if (body.category) textPrompt += `\nTemplate category hint: ${body.category}`;
  if (body.tone) textPrompt += `\nTone: ${body.tone}`;
  if (body.messageCount) textPrompt += `\nTarget message count: ${body.messageCount}`;
  if (scrapedContext) textPrompt += `\n\n${scrapedContext}`;
  return textPrompt;
}

function getMediaItems(body: GenerateRequest): string[] {
  return body.media || body.images || [];
}

function buildContentBlocks(body: GenerateRequest, scrapedContext?: string): ContentBlockParam[] {
  const blocks: ContentBlockParam[] = [];
  const mediaItems = getMediaItems(body);

  // Add image attachments first
  if (mediaItems.length) {
    for (let i = 0; i < mediaItems.length; i++) {
      const dataUrl = mediaItems[i];
      const match = dataUrl.match(/^data:((image)\/([^;]+));base64,(.+)$/);
      if (match) {
        blocks.push({
          type: 'image',
          source: { type: 'base64', media_type: match[1] as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp', data: match[4] },
        });
        blocks.push({
          type: 'text',
          text: `This is attachment ${i} (image, use __ATTACHMENT_${i}__ as mediaUrl). Analyze what it shows and incorporate it into the flow.`,
        });
      } else {
        // For video or unsupported media, describe it as text
        const videoMatch = dataUrl.match(/^data:(video\/[^;]+);base64,/);
        if (videoMatch) {
          blocks.push({
            type: 'text',
            text: `Attachment ${i} is a video (${videoMatch[1]}). Use __ATTACHMENT_${i}__ as mediaUrl with mediaType "video". Incorporate it into the flow.`,
          });
        }
      }
    }
  }

  // Add the text prompt
  blocks.push({ type: 'text', text: buildTextPrompt(body, scrapedContext) });

  return blocks;
}

function parseAndClean(text: string): string {
  return text
    .replace(/^```(?:json)?\n?/gm, '')
    .replace(/\n?```$/gm, '')
    .trim();
}

function addUUIDs(messages: GeneratedMessage[]) {
  return messages.map((msg) => ({
    ...msg,
    id: uuidv4(),
    buttons: msg.buttons?.map((btn) => ({ ...btn, id: uuidv4() })),
    listSections: msg.listSections?.map((section) => ({
      ...section,
      items: section.items?.map((item) => ({ ...item, id: uuidv4() })),
    })),
    carouselCards: msg.carouselCards?.map((card) => ({
      ...card,
      id: uuidv4(),
      buttons: card.buttons?.map((btn) => ({ ...btn, id: uuidv4() })),
    })),
  }));
}

function replaceAttachmentPlaceholders(messages: ReturnType<typeof addUUIDs>, mediaItems: string[]) {
  return messages.map((msg) => {
    let updated = { ...msg };
    if (updated.mediaUrl) {
      const attachMatch = updated.mediaUrl.match(/__ATTACHMENT_(\d+)__/);
      if (attachMatch && mediaItems.length) {
        const idx = parseInt(attachMatch[1]);
        if (mediaItems[idx]) {
          const mimeMatch = mediaItems[idx].match(/^data:(image|video)\//);
          const detectedType = mimeMatch ? mimeMatch[1] : 'image';
          updated = { ...updated, mediaUrl: mediaItems[idx], mediaType: detectedType, type: detectedType };
        }
      }
    }
    if (updated.carouselCards) {
      updated = {
        ...updated,
        carouselCards: updated.carouselCards.map((card) => {
          if (card.mediaUrl) {
            const cm = card.mediaUrl.match(/__ATTACHMENT_(\d+)__/);
            if (cm && mediaItems.length) {
              const idx = parseInt(cm[1]);
              if (mediaItems[idx]) {
                const mimeMatch = mediaItems[idx].match(/^data:(image|video)\//);
                const detectedType = mimeMatch ? mimeMatch[1] : 'image';
                return { ...card, mediaUrl: mediaItems[idx], mediaType: detectedType };
              }
            }
          }
          return card;
        }),
      };
    }
    return updated;
  });
}

function buildResult(parsed: { messages: GeneratedMessage[]; businessProfile: { name: string; avatarUrl?: string; isVerified?: boolean } }, mediaItems: string[]) {
  const sanitized = sanitizeMessages(parsed.messages);
  const withIds = addUUIDs(sanitized);
  const finalMessages = replaceAttachmentPlaceholders(withIds, mediaItems);

  return {
    messages: finalMessages,
    businessProfile: {
      name: parsed.businessProfile?.name || 'Business',
      avatarUrl: parsed.businessProfile?.avatarUrl,
      isVerified: parsed.businessProfile?.isVerified ?? true,
    },
  };
}

function extractText(response: Anthropic.Message): string {
  for (const block of response.content) {
    if (block.type === 'text') return block.text;
  }
  return '';
}

// ─── Core Handlers ───────────────────────────────────────────────

async function scrapeDescriptionUrls(description: string): Promise<string> {
  const urls = extractUrls(description);
  if (urls.length === 0) return '';
  const pages = await scrapeUrls(urls);
  return formatScrapedContext(pages);
}

export async function handleGenerateFlow(
  client: Anthropic,
  body: GenerateRequest,
) {
  const scrapedContext = await scrapeDescriptionUrls(body.description);
  const contentBlocks = buildContentBlocks(body, scrapedContext);
  const mediaItems = getMediaItems(body);

  const messages: MessageParam[] = [{ role: 'user', content: contentBlocks }];

  const result = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages,
  });

  const responseText = extractText(result);

  let parsed: { messages: GeneratedMessage[]; businessProfile: { name: string; avatarUrl?: string; isVerified?: boolean } };
  try {
    parsed = JSON.parse(parseAndClean(responseText));
  } catch {
    const retryResult = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [{ role: 'user', content: `Fix the following JSON to be valid. Respond with ONLY the corrected JSON, no explanation or markdown fences.\n\n${responseText}` }],
    });
    parsed = JSON.parse(parseAndClean(extractText(retryResult)));
  }

  const validation = validateFlowResponse(parsed);
  if (!validation.valid) {
    const fixPrompt = `The following JSON has validation errors:\n${validation.errors.join('\n')}\n\nFix the JSON to resolve these errors. Respond with ONLY the corrected JSON, no explanation.\n\n${JSON.stringify(parsed)}`;
    const retryResult = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: fixPrompt }],
    });
    parsed = JSON.parse(parseAndClean(extractText(retryResult)));

    const revalidation = validateFlowResponse(parsed);
    if (!revalidation.valid) {
      console.warn('Flow response still has validation issues after retry:', revalidation.errors);
    }
  }

  return buildResult(parsed, mediaItems);
}

export async function handleRefineFlow(
  client: Anthropic,
  body: RefineRequest,
) {
  const refinePrompt = `Here is an existing WhatsApp conversation flow as JSON:\n\n${JSON.stringify({ messages: body.messages, businessProfile: body.businessProfile }, null, 2)}\n\nThe user wants to refine this flow with the following instruction:\n"${body.refinement}"\n\nApply the requested changes and return the complete updated flow as JSON, following the same schema. Respond with ONLY the JSON.`;

  const result = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: refinePrompt }],
  });

  const responseText = extractText(result);

  let parsed: { messages: GeneratedMessage[]; businessProfile: { name: string; avatarUrl?: string; isVerified?: boolean } };
  try {
    parsed = JSON.parse(parseAndClean(responseText));
  } catch {
    const retryResult = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [{ role: 'user', content: `Fix the following JSON to be valid. Respond with ONLY the corrected JSON, no explanation or markdown fences.\n\n${responseText}` }],
    });
    parsed = JSON.parse(parseAndClean(extractText(retryResult)));
  }

  const validation = validateFlowResponse(parsed);
  if (!validation.valid) {
    console.warn('Refine response has validation issues:', validation.errors);
  }

  return buildResult(parsed, []);
}

export async function handleGenerateFlowStream(
  client: Anthropic,
  body: GenerateRequest,
  res: ServerResponse,
) {
  const mediaItems = getMediaItems(body);

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });

  const sendEvent = (type: string, data: unknown) => {
    res.write(`data: ${JSON.stringify({ type, ...data as object })}\n\n`);
  };

  try {
    sendEvent('progress', { stage: 'scraping' });

    const scrapedContext = await scrapeDescriptionUrls(body.description);
    const contentBlocks = buildContentBlocks(body, scrapedContext);

    sendEvent('progress', { stage: 'generating' });

    const stream = client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: contentBlocks }],
    });

    let fullText = '';
    let tokenCount = 0;

    stream.on('text', (text) => {
      fullText += text;
      tokenCount += text.length;
      sendEvent('progress', { stage: 'streaming', tokens: tokenCount });
    });

    await stream.finalMessage();

    sendEvent('progress', { stage: 'parsing' });

    let parsed: { messages: GeneratedMessage[]; businessProfile: { name: string; avatarUrl?: string; isVerified?: boolean } };
    try {
      parsed = JSON.parse(parseAndClean(fullText));
    } catch {
      const retryResult = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        messages: [{ role: 'user', content: `Fix the following JSON to be valid. Respond with ONLY the corrected JSON, no explanation or markdown fences.\n\n${fullText}` }],
      });
      parsed = JSON.parse(parseAndClean(extractText(retryResult)));
    }

    const validation = validateFlowResponse(parsed);
    if (!validation.valid) {
      console.warn('Stream response validation issues:', validation.errors);
    }

    const result = buildResult(parsed, mediaItems);

    for (const msg of result.messages) {
      sendEvent('message', { data: msg });
    }

    sendEvent('done', { data: result });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate flow';
    sendEvent('error', { error: message });
  } finally {
    res.end();
  }
}

// ─── Client Factory ───────────────────────────────────────────────

export function createAnthropicClient(apiKey: string): Anthropic {
  return new Anthropic({ apiKey });
}
