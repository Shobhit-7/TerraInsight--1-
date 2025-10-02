import { ProcessingJob, SatelliteData } from '@shared/types';
import { generateId } from '@shared/utils';

interface ProcessingJobFilters {
  status?: string;
  limit: number;
  offset: number;
}

interface CreateJobRequest {
  name: string;
  inputData: SatelliteData[];
  processingType: string;
  parameters?: any;
}

export class ProcessingService {
  private jobs: ProcessingJob[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    this.jobs = [
      {
        id: generateId(),
        name: 'NDVI Analysis - Central Park',
        status: 'completed',
        progress: 100,
        createdAt: '2024-01-01T10:00:00Z',
        completedAt: '2024-01-01T10:15:00Z',
        inputData: [],
        outputData: [],
      },
      {
        id: generateId(),
        name: 'Urban Change Detection',
        status: 'running',
        progress: 65,
        createdAt: '2024-01-02T14:30:00Z',
        inputData: [],
      },
    ];
  }

  async getProcessingJobs(filters: ProcessingJobFilters): Promise<ProcessingJob[]> {
    let filteredJobs = [...this.jobs];

    if (filters.status) {
      filteredJobs = filteredJobs.filter(job => job.status === filters.status);
    }

    return filteredJobs.slice(filters.offset, filters.offset + filters.limit);
  }

  async createProcessingJob(request: CreateJobRequest): Promise<ProcessingJob> {
    const job: ProcessingJob = {
      id: generateId(),
      name: request.name,
      status: 'pending',
      progress: 0,
      createdAt: new Date().toISOString(),
      inputData: request.inputData,
    };

    this.jobs.push(job);

    // Simulate processing
    setTimeout(() => {
      this.simulateProcessing(job.id);
    }, 1000);

    return job;
  }

  private simulateProcessing(jobId: string): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job) return;

    job.status = 'running';

    const progressInterval = setInterval(() => {
      job.progress += Math.random() * 10;

      if (job.progress >= 100) {
        job.progress = 100;
        job.status = 'completed';
        job.completedAt = new Date().toISOString();
        clearInterval(progressInterval);
      }
    }, 2000);
  }
}
