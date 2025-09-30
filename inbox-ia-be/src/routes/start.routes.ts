import { Router } from 'express';
import { getStart, postStart,postErrorFE } from '../controllers/start.controller';
import upload from '../middleware/upload';
const router = Router();

router.get('/', getStart);
router.post('/error', postErrorFE);
router.post('/api/classify', upload.single('file'), postStart);

export default router;
