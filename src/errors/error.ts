export class ConflictError extends Error {
  statusCode = 409;
  constructor(message: string) {
    super(message);
  }
}

export class ValidationError extends Error {
  statusCode = 400;
  constructor(message: string) {
    super(message);
  }
}
