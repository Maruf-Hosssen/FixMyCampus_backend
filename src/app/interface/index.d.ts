import { USER_ROLE } from '../modules/user/user.constant';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
        role: USER_ROLE;
      };
    }
  }
}

export {};