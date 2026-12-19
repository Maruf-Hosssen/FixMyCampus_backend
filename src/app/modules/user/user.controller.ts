
import { Request, Response } from 'express'
import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { UserServices } from './user.service'

// Create Student
const createStudent = catchAsync(async (req: Request, res: Response) => {
  const result = await UserServices.createStudent(req.body)

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Student created successfully!',
    data: result,
  })
})

// Create Staff
const createStaff = catchAsync(async (req: Request, res: Response) => {
  const result = await UserServices.createStaff(req.body)

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Staff created successfully!',
    data: result,
  })
})
//get staff
const getStaff = catchAsync(async(req:Request,res:Response)=>{
  const result=await UserServices.getStaff();
  res.status(httpStatus.OK).json({
    success: true,
    message: 'Staff members retrieved successfully!',
    data: result,
  })
})

//getStudent
const getStudent = catchAsync(async(req:Request,res:Response)=>{
  const result=await UserServices.getStudent();
  res.status(httpStatus.OK).json({
    success: true,
    message: 'Students retrieved successfully!',
    data: result,
  })
})

// Create Admin
const createAdmin = catchAsync(async (req: Request, res: Response) => {
  const result = await UserServices.createAdmin(req.body)

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Admin created successfully!',
    data: result,
  })
})
// Get My Profile
const getMyProfile = catchAsync(async (req: Request, res: Response) => {
  const result = await UserServices.getMyProfile(req.user)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Profile retrieved successfully!',
    data: result,
  })
})


//delete user
const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const { id: userId } = req.params
  const result = await UserServices.deleteUser(userId as string)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User deleted successfully!',
    data: result,
  })
})

export const UserControllers = {
  createStudent,
  createStaff,
  createAdmin,
  getStaff,
  getStudent,
  getMyProfile,
  deleteUser
}
