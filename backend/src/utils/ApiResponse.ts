export class ApiResponse {
  static success(data: any, meta?: any) {
    const response: any = { success: true, data };
    if (meta) response.meta = meta;
    return response;
  }

  static error(message: string, code: string = 'ERROR', details?: any) {
    const response: any = {
      success: false,
      error: { code, message },
    };
    if (details) response.error.details = details;
    return response;
  }

  static paginated(data: any[], page: number, limit: number, totalItems: number) {
    return {
      success: true,
      data,
      meta: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
      },
    };
  }
}
