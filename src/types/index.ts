// Common types shared across the application
// Add your app-wide type definitions here

export type ApiResponse<T> = {
  data: T;
  error: string | null;
  success: boolean;
};
