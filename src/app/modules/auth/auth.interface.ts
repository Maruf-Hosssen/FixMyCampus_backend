

import { Request } from 'express';
import { USER_ROLE } from '../user/user.constant';


export type TAuthUser = {
  userId: string;
  email: string;
  role: USER_ROLE;
};

export type AuthRequest = Request & {
  user: TAuthUser;
};
export type TLoginUser={
  email:string
  password:string
}