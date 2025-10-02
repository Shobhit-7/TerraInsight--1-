import { Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { SatelliteDataService } from '../services/SatelliteDataService';

const satelliteDataService = new SatelliteDataService();

export const getSatelliteData = asyncHandler(async (req: Request, res: Response) => {
  const { 
    bounds, 
    startDate, 
    endDate, 
    dataType, 
    limit = 100,
    offset = 0 
  } = req.query;

  const filters = {
    bounds: bounds ? JSON.parse(bounds as string) : undefined,
    startDate: startDate as string,
    endDate: endDate as string,
    dataType: dataType as string,
    limit: parseInt(limit as string),
    offset: parseInt(offset as string),
  };

  const data = await satelliteDataService.getSatelliteData(filters);

  res.json({
    success: true,
    data,
    message: 'Satellite data retrieved successfully',
  });
});

export const uploadSatelliteData = asyncHandler(async (req: Request, res: Response) => {
  const { file, metadata } = req.body;

  if (!file) {
    return res.status(400).json({
      success: false,
      error: 'No file provided',
    });
  }

  const result = await satelliteDataService.uploadSatelliteData(file, metadata);

  res.status(201).json({
    success: true,
    data: result,
    message: 'Satellite data uploaded successfully',
  });
});
