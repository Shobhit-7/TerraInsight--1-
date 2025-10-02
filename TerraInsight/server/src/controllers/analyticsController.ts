import { Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { AnalyticsService } from '../services/AnalyticsService';

const analyticsService = new AnalyticsService();

export const getAnalytics = asyncHandler(async (req: Request, res: Response) => {
  const { type, bounds, confidence } = req.query;

  const filters = {
    type: type as string,
    bounds: bounds ? JSON.parse(bounds as string) : undefined,
    confidence: confidence ? parseFloat(confidence as string) : undefined,
  };

  const analytics = await analyticsService.getAnalytics(filters);

  res.json({
    success: true,
    data: analytics,
    message: 'Analytics retrieved successfully',
  });
});

export const createAnalysis = asyncHandler(async (req: Request, res: Response) => {
  const { satelliteDataIds, analysisType, parameters } = req.body;

  if (!satelliteDataIds || !Array.isArray(satelliteDataIds)) {
    return res.status(400).json({
      success: false,
      error: 'Valid satellite data IDs required',
    });
  }

  const result = await analyticsService.createAnalysis(
    satelliteDataIds,
    analysisType,
    parameters
  );

  res.status(201).json({
    success: true,
    data: result,
    message: 'Analysis started successfully',
  });
});
