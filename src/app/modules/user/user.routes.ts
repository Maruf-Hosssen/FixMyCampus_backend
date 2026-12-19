
import express from 'express'
import { UserControllers } from './user.controller'
import validateRequest from '../../middleware/validateRequest'
import { UserValidation } from './user.validation'
import auth from '../../middleware/auth'
import { USER_ROLE } from './user.constant'


const router = express.Router()

// Create Student
router.post(
  '/create-student',
  auth(USER_ROLE.ADMIN),
  validateRequest(UserValidation.createStudentValidationSchema),
  UserControllers.createStudent,
)

// Create Staff
router.post(
  '/create-staff',
  auth(USER_ROLE.ADMIN),
  validateRequest(UserValidation.createStaffValidationSchema),
  UserControllers.createStaff,
)

//getStaff

router.get(
  '/all-staffs',
  auth(USER_ROLE.ADMIN),
  UserControllers.getStaff,
);

//getStudent
router.get('/all-students',
  auth(USER_ROLE.ADMIN),
  UserControllers.getStudent
)

// Create Admin
router.post(
  '/create-admin',
  auth(USER_ROLE.ADMIN),
  validateRequest(UserValidation.createAdminValidationSchema),
  UserControllers.createAdmin,
)
router.get(
    '/me',
    auth(USER_ROLE.ADMIN, USER_ROLE.STAFF, USER_ROLE.STUDENT),
    UserControllers.getMyProfile
)

router.delete(
  '/:id',
  auth(USER_ROLE.ADMIN),
  UserControllers.deleteUser,
)

export const userRoute = router
