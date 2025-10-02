import { Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { ProcessingService } from '../services/ProcessingService';

const processingService = new ProcessingService();

export const getProcessingJobs = asyncHandler(async (req: Request, res: Response) => {
  const { status, limit = 50, offset = 0 } = req.query;

  const filters = {
    status: status as string,
    limit: parseInt(limit as string),
    offset: parseInt(offset as string),
  };

  const jobs = await processingService.getProcessingJobs(filters);

  res.json({
    success: true,
    data: jobs,
    message: 'Processing jobs retrieved successfully',
  });
});

export const createProcessingJob = asyncHandler(async (req: Request, res: Response) => {
  const { name, inputData, processingType, parameters } = req.body;

  if (!name || !inputData) {
    return res.status(400).json({
      success: false,
      error: 'Job name and input data are required',
    });
  }

  const job = await processingService.createProcessingJob({
    name,
    inputData,
    processingType,
    parameters,
  });

  res.status(201).json({
    success: true,
    data: job,
    message: 'Processing job created successfully',
  });
});
