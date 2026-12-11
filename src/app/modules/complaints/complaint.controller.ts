import { Request, Response } from 'express';
import httpStatus from 'http-status';

import catchAsync from '../../utils/catchAsync';
import { ComplaintServices } from './complaint.service';
import { COMPLAINT_STATUS } from './complaint.constant';
import { AppError } from '../../error/appError';

// 1. Student creates a complaint
const createComplaint = catchAsync(
  async (req: Request, res: Response) => {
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

// 2. Admin gets all complaints
const getAllComplaints = catchAsync(
  async (req: Request, res: Response) => {
    const status = req.query.status;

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

    const result = await ComplaintServices.getAllComplaints(
      status as COMPLAINT_STATUS | undefined,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Complaints retrieved successfully!',
      data: result,
    });
  },
);

// 3. Student gets their own complaints
const getMyComplaints = catchAsync(
  async (req: Request, res: Response) => {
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
  async (req: Request, res: Response) => {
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
  async (req: Request, res: Response) => {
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

//staff find his complaints
const getMyAssignedComplaints = catchAsync(
  async (req: Request, res: Response) => {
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


//admin reject complaints
const rejectComplaint = catchAsync(
  async (req: Request, res: Response) => {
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

//get complaint history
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
  getComplaintHistory
};