
import { z } from 'zod';
import {
  COMPLAINT_CATEGORY,
  COMPLAINT_PRIORITY,
  COMPLAINT_STATUS,
} from './complaint.constant';

const createComplaintValidationSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(150),
    description: z.string().min(10),
    category: z.enum(COMPLAINT_CATEGORY),
    location: z.string().min(2),
    priority: z.enum(COMPLAINT_PRIORITY).optional(),
  }),
});

const assignComplaintValidationSchema = z.object({
  body: z.object({
    staffId: z.string(),
  }),
});

const updateComplaintStatusValidationSchema = z.object({
  body: z.object({
    status: z.enum([
      COMPLAINT_STATUS.IN_PROGRESS,
      COMPLAINT_STATUS.RESOLVED,
    ]),
  }),
});

const rejectComplaintValidationSchema = z.object({
  body: z.object({
    reason: z.string().min(5).max(500),
  }),
});

export const ComplaintValidation = {
  createComplaintValidationSchema,
  assignComplaintValidationSchema,
  updateComplaintStatusValidationSchema,
  rejectComplaintValidationSchema
};
