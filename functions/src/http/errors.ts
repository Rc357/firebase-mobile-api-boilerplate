export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code = "api/error",
  ) {
    super(message);
  }
}

export const badRequest = (message: string): ApiError =>
  new ApiError(400, message, "api/bad-request");

export const unauthorized = (message = "Authentication required."): ApiError =>
  new ApiError(401, message, "api/unauthorized");

export const forbidden = (message = "Permission denied."): ApiError =>
  new ApiError(403, message, "api/forbidden");
