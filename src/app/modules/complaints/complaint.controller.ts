
import { Response, Request } from 'express';
import httpStatus from 'http-status';

import catchAsync from '../../utils/catchAsync';
import { ComplaintServices } from './complaint.service';
import { COMPLAINT_CATEGORY, COMPLAINT_PRIORITY, COMPLAINT_STATUS } from './complaint.constant';
import { AppError } from '../../error/appError';
import { AuthRequest } from '../auth/auth.interface';


// 1. Student creates a complaint

const createComplaint = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const result = await ComplaintServices.createComplaint(
      req.body,
      req.user!.userId,
    );

    res.status(httpStatus.CREATED).json({
      success: true,
      message: 'Complaint created successfully!',
      data: result,
    });
  },
);
const getAllComplaints = catchAsync(
  async (req: Request, res: Response) => {
    const { status, category, priority, assignedTo, startDate, endDate } =
      req.query;

    // Validate status
    if (
      status !== undefined &&
      (typeof status !== 'string' ||
        !Object.values(COMPLAINT_STATUS).includes(
          status as COMPLAINT_STATUS,
        ))
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Invalid complaint status!',
      );
    }

    // Validate category
    if (
      category !== undefined &&
      (typeof category !== 'string' ||
        !Object.values(COMPLAINT_CATEGORY).includes(
          category as COMPLAINT_CATEGORY,
        ))
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Invalid complaint category!',
      );
    }

    // Validate priority
    if (
      priority !== undefined &&
      (typeof priority !== 'string' ||
        !Object.values(COMPLAINT_PRIORITY).includes(
          priority as COMPLAINT_PRIORITY,
        ))
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Invalid complaint priority!',
      );
    }

    const result = await ComplaintServices.getAllComplaints({
      status: status as COMPLAINT_STATUS | undefined,
      category: category as COMPLAINT_CATEGORY | undefined,
      priority: priority as COMPLAINT_PRIORITY | undefined,
      assignedTo: typeof assignedTo === 'string' ? assignedTo : undefined,
      startDate: typeof startDate === 'string' ? startDate : undefined,
      endDate: typeof endDate === 'string' ? endDate : undefined,
    });

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaints retrieved successfully!',
      data: result,
    });
  },
);

// 3. Student gets their own complaints
const getMyComplaints = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const result = await ComplaintServices.getMyComplaints(
      req.user!.userId,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'My complaints retrieved successfully!',
      data: result,
    });
  },
);

// 4. Admin assigns a complaint to staff
const assignComplaint = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const complaintId = req.params.complaintId as string;

    const result = await ComplaintServices.assignComplaint(
      complaintId,
      req.body.staffId,
      req.user!.userId,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaint assigned successfully!',
      data: result,
    });
  },
);

// 5. Staff updates complaint status
const updateComplaintStatus = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const complaintId = req.params.complaintId as string;
    const { status } = req.body;

    const result = await ComplaintServices.updateComplaintStatus(
      complaintId,
      req.user!.userId,
      status,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaint status updated successfully!',
      data: result,
    });
  },
);

// 6. Staff finds assigned complaints
const getMyAssignedComplaints = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const result = await ComplaintServices.getMyAssignedComplaints(
      req.user!.userId,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Assigned complaints retrieved successfully!',
      data: result,
    });
  },
);

// 7. Admin rejects complaints
const rejectComplaint = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const complaintId = req.params.complaintId as string;

    const result = await ComplaintServices.rejectComplaint(
      complaintId,
      req.body.reason,
      req.user!.userId,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaint rejected successfully!',
      data: result,
    });
  },
);

// 8. Get complaint history
const getComplaintHistory = catchAsync(
  async (req: Request, res: Response) => {
    const complaintId = req.params.complaintId as string;

    const result =
      await ComplaintServices.getComplaintHistory(complaintId);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaint history retrieved successfully!',
      data: result,
    });
  },
);

export const ComplaintControllers = {
  createComplaint,
  getAllComplaints,
  getMyComplaints,
  assignComplaint,
  updateComplaintStatus,
  getMyAssignedComplaints,
  rejectComplaint,
  getComplaintHistory,
};
