import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middleware/errorHandler';
import startRoutes from './routes/start.routes';
import { apiKeyAuth } from './middleware/apiKeyAuth';
const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(cookieParser());
app.use(express.json());
app.use('/',apiKeyAuth, startRoutes);


app.use(errorHandler);

export default app;