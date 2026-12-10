
import httpStatus from 'http-status';
import { Complaint } from './complaint.model';
import { TCreateComplaint } from './complaint.interface';
import { AppError } from '../../error/appError';
import { User } from '../user/user.model';
import { USER_ROLE } from '../user/user.constant';
import { COMPLAINT_STATUS } from './complaint.constant';

// 1. Student creates a complaint
const createComplaint = async (
  payload: TCreateComplaint,
  studentId: string,
) => {
  const result = await Complaint.create({
    ...payload,
    submittedBy: studentId,
  });

  return result;
};

// 2. Admin gets all complaints
const getAllComplaints = async (status?: COMPLAINT_STATUS) => {
  const filter = status ? { status } : {};

  const result = await Complaint.find(filter)
    .populate('submittedBy', 'name email studentId department')
    .populate('assignedTo', 'name email department')
    .sort({ createdAt: -1 });

  return result;
};

// 3. Student gets their own complaints
const getMyComplaints = async (studentId: string) => {
  const result = await Complaint.find({
    submittedBy: studentId,
  })
    .populate('assignedTo', 'name email')
    .sort({ createdAt: -1 });

  return result;
};

// 4. Admin assigns complaint to staff
const assignComplaint = async (
  complaintId: string,
  staffId: string,
) => {
  const staff = await User.findOne({
    _id: staffId,
    role: USER_ROLE.STAFF,
  });

  if (!staff) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Staff member not found!',
    );
  }

  const complaint = await Complaint.findById(complaintId);

  if (!complaint) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Complaint not found!',
    );
  }

  if (
    complaint.status === COMPLAINT_STATUS.RESOLVED ||
    complaint.status === COMPLAINT_STATUS.REJECTED
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'This complaint cannot be assigned!',
    );
  }
checkComplaintClosed(complaint.status);
  complaint.assignedTo = staff._id;
  complaint.status = COMPLAINT_STATUS.ASSIGNED;

  await complaint.save();

  return complaint;
};

// 5. Staff updates complaint status
const updateComplaintStatus = async (
  complaintId: string,
  staffId: string,
  status: COMPLAINT_STATUS,
) => {
  const complaint = await Complaint.findOne({
    _id: complaintId,
    assignedTo: staffId,
  });

  if (!complaint) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Assigned complaint not found!',
    );
  }

  if (
    complaint.status === COMPLAINT_STATUS.RESOLVED ||
    complaint.status === COMPLAINT_STATUS.REJECTED
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'This complaint is already closed!',
    );
  }
  checkComplaintClosed(complaint.status);

  complaint.status = status;

  await complaint.save();

  return complaint;
};

//staff can see his/her complaints
const getMyAssignedComplaints = async (staffId: string) => {
  const result = await Complaint.find({
    assignedTo: staffId,
  })
    .populate('submittedBy', 'name email studentId department')
    .populate('assignedTo', 'name email department')
    .sort({ createdAt: -1 });

  return result;
};


//admin reject complaints 
const rejectComplaint = async (
  complaintId: string,
  reason: string,
) => {
  const complaint = await Complaint.findById(complaintId);

  if (!complaint) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Complaint not found!',
    );
  }

  // Prevent rejecting an already closed complaint
  checkComplaintClosed(complaint.status);

  complaint.status = COMPLAINT_STATUS.REJECTED;
  complaint.adminNote = reason;
  complaint.rejectedAt = new Date();

  await complaint.save();

  return complaint;
};

//closed complaints cannot be update
const checkComplaintClosed = (status: COMPLAINT_STATUS) => {
  if (
    status === COMPLAINT_STATUS.RESOLVED ||
    status === COMPLAINT_STATUS.REJECTED
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'This complaint is already closed and cannot be updated!',
    );
  }
};

export const ComplaintServices = {
  createComplaint,
  getAllComplaints,
  getMyComplaints,
  assignComplaint,
  updateComplaintStatus,
  getMyAssignedComplaints,
  rejectComplaint,
  checkComplaintClosed
};
