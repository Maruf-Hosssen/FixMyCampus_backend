
import { Schema, model } from 'mongoose';
import { IComplaint } from './complaint.interface';
import {
  COMPLAINT_CATEGORY,
  COMPLAINT_PRIORITY,
  COMPLAINT_STATUS,
} from './complaint.constant';

const complaintSchema = new Schema<IComplaint>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: Object.values(COMPLAINT_CATEGORY),
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    priority: {
      type: String,
      enum: Object.values(COMPLAINT_PRIORITY),
      default: COMPLAINT_PRIORITY.MEDIUM,
    },

    status: {
      type: String,
      enum: Object.values(COMPLAINT_STATUS),
      default: COMPLAINT_STATUS.SUBMITTED,
    },

    submittedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
rejectedAt: {
  type: Date,
},
    adminNote: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Complaint = model<IComplaint>(
  'Complaint',
  complaintSchema,
);
