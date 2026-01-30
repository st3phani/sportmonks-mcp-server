import './env.js';
import { startStdioServer } from './mcp/server.js';

startStdioServer().catch(error => {
  console.error(error);
  process.exit(1);
});
