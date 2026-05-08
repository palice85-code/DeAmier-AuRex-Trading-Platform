import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'DeAmier AuRex Trading Platform is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.get('/api/v1/status', (req: Request, res: Response) => {
  res.status(200).json({
    platform: 'DeAmier AuRex Trading Platform',
    version: '1.0.0',
    status: 'active',
  });
});

// Error Handling
app.use((err: any, req: Request, res: Response) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 DeAmier AuRex Trading Platform running on port ${PORT}`);
});

export default app;
