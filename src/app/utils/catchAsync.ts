
import {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';

const catchAsync = <TRequest extends Request = Request>(
  fn: (
    req: TRequest,
    res: Response,
    next: NextFunction,
  ) => Promise<any>,
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(
      fn(req as TRequest, res, next),
    ).catch((err) => next(err));
  };
};

export default catchAsync;
