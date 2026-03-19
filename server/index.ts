import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import {
  createAnthropicClient,
  handleGenerateFlow,
  handleRefineFlow,
  handleGenerateFlowStream,
  type GenerateRequest,
  type RefineRequest,
} from './handler';

const PORT = parseInt(process.env.PORT || '3000', 10);
const DIST_DIR = join(import.meta.dirname, '..', 'dist');
const API_KEY = process.env.ANTHROPIC_API_KEY;

if (!API_KEY) {
  console.error('Error: ANTHROPIC_API_KEY environment variable is required.');
  process.exit(1);
}

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function readBody(req: import('node:http').IncomingMessage): Promise<Record<string, unknown>> {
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

async function main() {
  const client = createAnthropicClient(API_KEY);

  const server = createServer(async (req, res) => {
    const url = req.url || '/';

    // API routes
    if (url === '/api/generate-flow' && req.method === 'POST') {
      try {
        const body = await readBody(req) as GenerateRequest;
        if (!body.description?.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Please provide a flow description.' }));
          return;
        }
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

    if (url === '/api/generate-flow-stream' && req.method === 'POST') {
      try {
        const body = await readBody(req) as GenerateRequest;
        if (!body.description?.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Please provide a flow description.' }));
          return;
        }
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

    if (url === '/api/refine-flow' && req.method === 'POST') {
      try {
        const body = await readBody(req) as RefineRequest;
        if (!body.refinement?.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Please provide a refinement instruction.' }));
          return;
        }
        const result = await handleRefineFlow(client, body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to refine flow';
        console.error('Refine flow error:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: message }));
      }
      return;
    }

    // Static file serving
    let filePath = join(DIST_DIR, url === '/' ? 'index.html' : url);

    // SPA fallback: if file doesn't exist and it's not an asset, serve index.html
    if (!existsSync(filePath)) {
      const ext = extname(filePath);
      if (!ext || ext === '.html') {
        filePath = join(DIST_DIR, 'index.html');
      } else {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
    }

    try {
      const content = readFileSync(filePath);
      const ext = extname(filePath);
      const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(content);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
