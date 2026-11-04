export interface CV {
  id?: string;
  _id?: string;
  url: string;
  fileName: string;
  fileSize?: number;
  uploadedAt?: Date;
  /** Timestamp dari MongoDB (lean document) */
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

/** Bentuk data yang dikembalikan API POST /api/cv */
export interface CVUploadResponse {
  success: boolean;
  url: string;
  fileName: string;
  cv: CV;
}

/** Helper: ekstrak pesan error tanpa `any` */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Unknown error';
}
