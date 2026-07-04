export class ApiError extends Error {
  constructor(status, message, code = "api/error") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const badRequest = (message) =>
  new ApiError(400, message, "api/bad-request");

export const unauthorized = (message = "Authentication required.") =>
  new ApiError(401, message, "api/unauthorized");

export const forbidden = (message = "Permission denied.") =>
  new ApiError(403, message, "api/forbidden");
