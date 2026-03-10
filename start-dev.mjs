import { createServer } from 'vite';
import { resolve } from 'path';
import { hostname } from 'os';

async function startDevServer() {
  try {
    const server = await createServer({
      configFile: resolve(process.cwd(), 'vite.config.dev.ts'),
      root: process.cwd(),
      server: {
        host: true,
        port: 5181,
      }
    });
    
    await server.listen();
    const resolved = server.resolvedUrls;
    const localUrl = resolved?.local?.[0] || 'http://localhost:5180';
    const networkUrl = resolved?.network?.[0] || `http://${hostname()}:5180`;

    console.log('Development server running at:');
    console.log(`  Local: ${localUrl}`);
    console.log(`  Network: ${networkUrl}`);
  } catch (error) {
    console.error('Failed to start development server:', error);
  }
}

startDevServer();
