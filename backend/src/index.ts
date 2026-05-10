import 'express-async-errors';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { authRouter } from './routes/auth';
import { userModuleRouter } from './modules/user/routes';
import { pathsRouter } from './routes/paths';
import { lessonsRouter } from './routes/lessons';
import { exercisesRouter } from './routes/exercises';
import { sankalpaRouter } from './routes/sankalpa';
import { dharmiRouter } from './routes/dharmi';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { requestId } from './middleware/requestId';

const app = express();

// ─── Security & Middleware ────────────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGINS ?? '').split(','),
    credentials: true,
  }),
);
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.use(requestId);
app.use(requestLogger);

// ─── Rate Limiting ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'dharmapath-backend', ts: new Date().toISOString() });
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/auth', authRouter);
app.use('/user', userModuleRouter);
app.use('/', pathsRouter);        // /paths, /chapters, /lessons
app.use('/exercises', exercisesRouter);
app.use('/sankalpa', sankalpaRouter);
app.use('/dharmi', dharmiRouter);

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = Number(process.env.PORT ?? 4000);
app.listen(PORT, () => {
  console.log(`🕉  DharmaPath API running on http://localhost:${PORT}`);
});

export default app;
