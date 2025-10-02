import express from 'express';
import { getProcessingJobs, createProcessingJob } from '../controllers/processingController';

const router = express.Router();

router.get('/jobs', getProcessingJobs);
router.post('/jobs', createProcessingJob);

export default router;
