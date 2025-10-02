import express from 'express';
import { getSatelliteData, uploadSatelliteData } from '../controllers/satelliteController';

const router = express.Router();

router.get('/', getSatelliteData);
router.post('/upload', uploadSatelliteData);

export default router;
