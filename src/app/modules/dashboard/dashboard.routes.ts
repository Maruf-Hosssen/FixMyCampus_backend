import express from 'express';

import auth from '../../middleware/auth';
import { USER_ROLE } from '../user/user.constant';
import { DashboardControllers } from './dashboard.controller';

const router = express.Router();

router.get(
  '/',
  auth(
    USER_ROLE.STUDENT,
    USER_ROLE.STAFF,
    USER_ROLE.ADMIN,
  ),
  DashboardControllers.getDashboard,
);

export const DashboardRoutes = router;