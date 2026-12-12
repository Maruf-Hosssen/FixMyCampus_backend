import { Response } from 'express';
import { AuthRequest } from '../auth/auth.interface';
import httpStatus from 'http-status';

import catchAsync from '../../utils/catchAsync';
import { DashboardServices } from './dashboard.service';
import { USER_ROLE } from '../user/user.constant';

const getDashboard = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const role = req.user!.role as USER_ROLE;

    const result = await DashboardServices.getDashboardData(
      userId,
      role,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Dashboard data retrieved successfully!',
      data: result,
    });
  },
);

export const DashboardControllers = {
  getDashboard,
};