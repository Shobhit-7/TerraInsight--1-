import express from 'express';

const router = express.Router();

router.get('/profile', (req, res) => {
  res.json({
    success: true,
    data: {
      id: '1',
      name: 'Demo User',
      email: 'demo@terrainsight.com',
      role: 'analyst',
    },
  });
});

export default router;
