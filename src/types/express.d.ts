import 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
        role: 'STUDENT' | 'STAFF' | 'ADMIN';
      };
    }
  }
}

export {};