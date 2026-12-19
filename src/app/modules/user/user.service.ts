
import {  ICreateStudent, ICreateStaff, ICreateAdmin, TUser } from './user.interface'
import { User } from './user.model'
import { USER_ROLE } from './user.constant'

// Create Student
const createStudent = async (payload: ICreateStudent) => {
  const {name, email, studentId, department, password } = payload

  // Check existing username or email
  const existingUser = await User.findOne({
    $or: [{ email }, { studentId }],
  })

  if (existingUser) {
    throw new Error('Username, email or student ID already exists!')
  }

  const userData: Partial<TUser> = {
    name,
    email,
    password,
    studentId,
    department,
    role: USER_ROLE.STUDENT,
  }

  const result = await User.create(userData)

  return result
}
//get students
const getStudent=async()=>{
  const staff= await User.find({
    role:USER_ROLE.STUDENT
  })
  return staff;
}

// Create Staff
const createStaff = async (payload: ICreateStaff) => {
  const { name, email, password } = payload

  const existingUser = await User.findOne({
    $or: [{ email }],
  })

  if (existingUser) {
    throw new Error('Username or email already exists!')
  }

  const userData: Partial<TUser> = {
    name,
    email,
    password,
    role: USER_ROLE.STAFF,
  }

  const result = await User.create(userData)

  return result
}

//get staffs
const getStaff=async()=>{
  const staff= await User.find({
    role:USER_ROLE.STAFF
  })
  return staff;
}

// Create Admin
const createAdmin = async (payload: ICreateAdmin) => {
  const { name, email, password } = payload

  const existingUser = await User.findOne({
    $or: [{ email }],
  })

  if (existingUser) {
    throw new Error('Username or email already exists!')
  }

  const userData: Partial<TUser> = {
   name,
    email,
    password,
    role: USER_ROLE.ADMIN,
  }

  const result = await User.create(userData)

  return result
}
// Get My Profile
const getMyProfile = async (userData: any) => {
    const user = await User.findById(userData.userId).select(
        '-password -__v'
    );

    

    if (!user) {
        throw new Error('User not found!');
    }

    return user;
};


//delete user
const deleteUser = async (userId: string) => {
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw new Error('User not found!');
  }

  return user;
}

export const UserServices = {
  createStudent,
  createStaff,
  createAdmin,
  getStaff,
  getStudent,
  getMyProfile,
  deleteUser
}
