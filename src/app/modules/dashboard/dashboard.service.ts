
import { User } from '../user/user.model';

import { USER_ROLE } from '../user/user.constant';
import { COMPLAINT_STATUS } from '../complaints/complaint.constant';
import { Complaint } from '../complaints/complaint.model';


const getStudentDashboard = async (userId: string) => {
  const studentFilter = { submittedBy: userId };

  const [
    totalComplaints,
    resolvedComplaints,
    rejectedComplaints,
    recentComplaints,
  ] = await Promise.all([
    Complaint.countDocuments(studentFilter),

    Complaint.countDocuments({
      ...studentFilter,
      status: COMPLAINT_STATUS.RESOLVED,
    }),

    Complaint.countDocuments({
      ...studentFilter,
      status: COMPLAINT_STATUS.REJECTED,
    }),

    Complaint.find(studentFilter)
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  const pendingComplaints =
    totalComplaints - resolvedComplaints - rejectedComplaints;

  return {
    totalComplaints,
    pendingComplaints,
    resolvedComplaints,
    rejectedComplaints,
    recentComplaints,
  };
};

const getStaffDashboard = async (userId: string) => {
  const staffFilter = { assignedTo: userId };

  const [
    assignedComplaints,
    inProgressComplaints,
    completedComplaints,
    recentComplaints,
  ] = await Promise.all([
    Complaint.countDocuments({
      ...staffFilter,
      status: COMPLAINT_STATUS.ASSIGNED,
    }),

    Complaint.countDocuments({
      ...staffFilter,
      status: COMPLAINT_STATUS.IN_PROGRESS,
    }),

    Complaint.countDocuments({
      ...staffFilter,
      status: COMPLAINT_STATUS.RESOLVED,
    }),

    Complaint.find(staffFilter)
      .populate('submittedBy', 'name email studentId')
      .sort({ updatedAt: -1 })
      .limit(5),
  ]);

  const totalAssigned =
    assignedComplaints +
    inProgressComplaints +
    completedComplaints;

  const completionRate =
    totalAssigned === 0
      ? 0
      : Number(
          ((completedComplaints / totalAssigned) * 100).toFixed(2),
        );

  return {
    assignedComplaints,
    inProgressComplaints,
    completedComplaints,
    totalAssigned,
    completionRate,
    recentComplaints,
  };
};

const getAdminDashboard = async () => {
  const [
    totalComplaints,
    pendingComplaints,
    assignedComplaints,
    inProgressComplaints,
    resolvedComplaints,
    rejectedComplaints,
    totalStaff,
    totalStudents,
    recentComplaints,
  ] = await Promise.all([
    Complaint.countDocuments(),

    Complaint.countDocuments({
      status: {
        $in: [
          COMPLAINT_STATUS.SUBMITTED,
          COMPLAINT_STATUS.UNDER_REVIEW,
        ],
      },
    }),

    Complaint.countDocuments({
      status: COMPLAINT_STATUS.ASSIGNED,
    }),

    Complaint.countDocuments({
      status: COMPLAINT_STATUS.IN_PROGRESS,
    }),

    Complaint.countDocuments({
      status: COMPLAINT_STATUS.RESOLVED,
    }),

    Complaint.countDocuments({
      status: COMPLAINT_STATUS.REJECTED,
    }),

    User.countDocuments({ role: USER_ROLE.STAFF }),

    User.countDocuments({ role: USER_ROLE.STUDENT }),

    Complaint.find()
      .populate('submittedBy', 'name email studentId')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  const resolutionRate =
    totalComplaints === 0
      ? 0
      : Number(
          ((resolvedComplaints / totalComplaints) * 100).toFixed(2),
        );

  return {
    totalComplaints,
    pendingComplaints,
    assignedComplaints,
    inProgressComplaints,
    resolvedComplaints,
    rejectedComplaints,
    totalStaff,
    totalStudents,
    resolutionRate,
    recentComplaints,
  };
};

const getDashboardData = async (
  userId: string,
  role: USER_ROLE,
) => {
  switch (role) {
    case USER_ROLE.STUDENT:
      return getStudentDashboard(userId);

    case USER_ROLE.STAFF:
      return getStaffDashboard(userId);

    case USER_ROLE.ADMIN:
      return getAdminDashboard();

    default:
      return null;
  }
};

export const DashboardServices = {
  getDashboardData,
};