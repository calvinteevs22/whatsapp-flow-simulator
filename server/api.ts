import type { Plugin } from 'vite';
import { loadEnv } from 'vite';
import type { IncomingMessage } from 'node:http';
import Anthropic from '@anthropic-ai/sdk';
import {
  createAnthropicClient,
  handleGenerateFlow,
  handleRefineFlow,
  handleGenerateFlowStream,
  type GenerateRequest,
  type RefineRequest,
} from './handler';

function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk: Buffer) => { data += chunk.toString(); });
    req.on('end', () => {
      try { resolve(JSON.parse(data)); }
      catch { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

export function apiPlugin(): Plugin {
  let apiKey: string | undefined;
  let anthropicClient: Anthropic | null = null;

  function ensureClient(): Anthropic {
    if (!anthropicClient) {
      anthropicClient = createAnthropicClient(apiKey!);
    }
    return anthropicClient;
  }

  return {
    name: 'api-server',
    config(_, { mode }) {
      const env = loadEnv(mode, process.cwd(), '');
      apiKey = env.ANTHROPIC_API_KEY;
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // POST /api/generate-flow
        if (req.url === '/api/generate-flow' && req.method === 'POST') {
          if (!apiKey) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API key not configured. Please set ANTHROPIC_API_KEY in your .env file.' }));
            return;
          }

          try {
            const body = await readBody(req) as GenerateRequest;
            if (!body.description?.trim()) {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Please provide a flow description.' }));
              return;
            }

            const client = ensureClient();
            const result = await handleGenerateFlow(client, body);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
          } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to generate flow';
            console.error('Generate flow error:', err);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: message }));
          }
          return;
        }

        // POST /api/generate-flow-stream (SSE)
        if (req.url === '/api/generate-flow-stream' && req.method === 'POST') {
          if (!apiKey) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API key not configured.' }));
            return;
          }

          try {
            const body = await readBody(req) as GenerateRequest;
            if (!body.description?.trim()) {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Please provide a flow description.' }));
              return;
            }
            const client = ensureClient();
            await handleGenerateFlowStream(client, body, res);
          } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to generate flow';
            console.error('Stream flow error:', err);
            if (!res.headersSent) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: message }));
            }
          }
          return;
        }

        // POST /api/refine-flow
        if (req.url === '/api/refine-flow' && req.method === 'POST') {
          res.setHeader('Content-Type', 'application/json');

          if (!apiKey) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'API key not configured.' }));
            return;
          }

          try {
            const body = await readBody(req) as RefineRequest;
            if (!body.refinement?.trim()) {
              res.writeHead(400);
              res.end(JSON.stringify({ error: 'Please provide a refinement instruction.' }));
              return;
            }

            const client = ensureClient();
            const result = await handleRefineFlow(client, body);
            res.writeHead(200);
            res.end(JSON.stringify(result));
          } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to refine flow';
            console.error('Refine flow error:', err);
            res.writeHead(500);
            res.end(JSON.stringify({ error: message }));
          }
          return;
        }

        next();
      });
    },
  };
}
