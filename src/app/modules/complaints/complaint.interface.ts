
import { Types } from 'mongoose';
import {
  COMPLAINT_CATEGORY,
  COMPLAINT_PRIORITY,
  COMPLAINT_STATUS,
} from './complaint.constant';

export type IComplaint = {
  title: string;
  description: string;
  category: COMPLAINT_CATEGORY;
  location: string;
  priority: COMPLAINT_PRIORITY;
  status: COMPLAINT_STATUS;

  submittedBy: Types.ObjectId;
  assignedTo?: Types.ObjectId;

  adminNote?: string;
statusHistory: TComplaintHistory[];
  createdAt?: Date;
  updatedAt?: Date;
  rejectedAt?: Date;
};

export type TCreateComplaint = {
  title: string;
  description: string;
  category: COMPLAINT_CATEGORY;
  location: string;
  priority?: COMPLAINT_PRIORITY;
};

export type TAssignComplaint = {
  staffId: string;
};

export type TUpdateComplaintStatus = {
  status: COMPLAINT_STATUS;
};

export type TComplaintFilters = {
  status?: COMPLAINT_STATUS;
  category?: COMPLAINT_CATEGORY;
  priority?: COMPLAINT_PRIORITY;
};
export type TRejectComplaint = {
  reason: string;
};

export type TComplaintHistory = {
  status: COMPLAINT_STATUS;
  changedBy: Types.ObjectId;
  note?: string;
  changedAt: Date;
};