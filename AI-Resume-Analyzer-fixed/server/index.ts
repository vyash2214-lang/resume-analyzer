import express from 'express';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json({ limit: '2mb' }));

app.post('/api/analyze', async (req, res) => {
  const endpoint = process.env.AI_API_URL;
  const apiKey = process.env.AI_API_KEY;
  if (!endpoint || !apiKey) {
    res.status(503).json({ available: false, message: 'No server AI provider configured. Use the labeled rule-based demo analysis.' });
    return;
  }
  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(req.body),
    });
    const payload = await upstream.json();
    res.status(upstream.status).json(payload);
  } catch {
    res.status(502).json({ available: false, message: 'The configured AI provider could not be reached.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(root, 'dist')));
  app.get('/{*splat}', (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
  app.listen(port, '0.0.0.0', () => console.log(`AI Resume Analyzer listening on ${port}`));
} else {
  const vite = await createViteServer({ root, server: { middlewareMode: true, host: '0.0.0.0', port }, appType: 'spa' });
  app.use(vite.middlewares);
  app.listen(port, '0.0.0.0', () => console.log(`AI Resume Analyzer dev server listening on ${port}`));
}
