/** An error Fastify turns into a response with this status code and message. */
class HttpError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

export const badRequest = (message: string) => new HttpError(400, message);
export const notFound = (thing: string) => new HttpError(404, `${thing} not found`);
