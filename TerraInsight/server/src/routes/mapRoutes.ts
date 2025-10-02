import express from 'express';

const router = express.Router();

router.get('/layers', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 'satellite', name: 'Satellite', type: 'raster' },
      { id: 'terrain', name: 'Terrain', type: 'raster' },
      { id: 'street', name: 'Street', type: 'raster' },
    ],
  });
});

export default router;
