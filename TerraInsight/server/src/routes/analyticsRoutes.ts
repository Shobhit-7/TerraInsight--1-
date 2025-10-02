import express from 'express';
import { getAnalytics, createAnalysis } from '../controllers/analyticsController';

const router = express.Router();

router.get('/', getAnalytics);
router.post('/analyze', createAnalysis);

export default router;
