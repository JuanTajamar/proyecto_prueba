import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json(ApiResponse.error(err.message, err.code));
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json(ApiResponse.error('Internal server error', 'INTERNAL_ERROR'));
}
