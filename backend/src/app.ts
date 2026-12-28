import express from 'express';
import helmet from 'helmet';
export const app = express();
app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '64kb' }));
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', service: 'clinical-saas-api' }));
app.use('/api/v1', (_req, res) => res.status(200).json({ success: true, data: { status: 'scaffold' }, error: null }));
app.use((_req, res) => res.status(404).json({ success: false, data: null, error: { code: 'NOT_FOUND', message: 'Route not found' } }));
