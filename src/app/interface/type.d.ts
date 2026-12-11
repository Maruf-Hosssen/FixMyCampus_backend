import { USER_ROLE } from '../../app/modules/user/user.constant';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      userId: string;
      email: string;
      role: USER_ROLE;
    };
  }
}

export {};