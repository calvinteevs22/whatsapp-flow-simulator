import type { Industry, TemplateCategory, Message, BusinessProfile } from '../types';

export interface GenerateFlowRequest {
  description: string;
  media?: string[];
  /** @deprecated Use `media` instead */
  images?: string[];
  industry?: Industry;
  category?: TemplateCategory;
  tone?: string;
  messageCount?: number;
}

export interface GenerateFlowResponse {
  messages: Message[];
  businessProfile: BusinessProfile;
}

export async function generateFlow(
  req: GenerateFlowRequest,
  signal?: AbortSignal,
): Promise<GenerateFlowResponse> {
  const res = await fetch('/api/generate-flow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to generate flow' }));
    throw new Error(err.error || 'Failed to generate flow');
  }

  return res.json();
}

export interface RefineFlowRequest {
  messages: Message[];
  businessProfile: BusinessProfile;
  refinement: string;
}

export async function refineFlow(
  req: RefineFlowRequest,
  signal?: AbortSignal,
): Promise<GenerateFlowResponse> {
  const res = await fetch('/api/refine-flow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to refine flow' }));
    throw new Error(err.error || 'Failed to refine flow');
  }

  return res.json();
}
