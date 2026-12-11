
import { Schema, model } from 'mongoose';
import { IComplaint } from './complaint.interface';
import {
  COMPLAINT_CATEGORY,
  COMPLAINT_PRIORITY,
  COMPLAINT_STATUS,
} from './complaint.constant';

const complaintHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: Object.values(COMPLAINT_STATUS),
      required: true,
    },
    changedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    note: {
      type: String,
      trim: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);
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
    statusHistory: {
  type: [complaintHistorySchema],
  default: [],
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
