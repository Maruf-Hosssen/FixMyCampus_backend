
import express from 'express';

import auth from '../../middleware/auth';
import validateRequest from '../../middleware/validateRequest';

import { USER_ROLE } from '../user/user.constant';
import { ComplaintControllers } from './complaint.controller';
import { ComplaintValidation } from './complaint.validation';

const router = express.Router();

// Student creates complaint
router.post(
  '/',
  auth(USER_ROLE.STUDENT),
  validateRequest(
    ComplaintValidation.createComplaintValidationSchema,
  ),
  ComplaintControllers.createComplaint,
);

// Admin gets all complaints
router.get(
  '/',
  auth(USER_ROLE.ADMIN),
  ComplaintControllers.getAllComplaints,
);

// Student gets their own complaints
router.get(
  '/my-complaints',
  auth(USER_ROLE.STUDENT),
  ComplaintControllers.getMyComplaints,
);

// Admin assigns complaint to staff
router.patch(
  '/:complaintId/assign',
  auth(USER_ROLE.ADMIN),
  validateRequest(
    ComplaintValidation.assignComplaintValidationSchema,
  ),
  ComplaintControllers.assignComplaint,
);

// Assigned staff updates complaint status
router.patch(
  '/:complaintId/status',
  auth(USER_ROLE.STAFF),
  validateRequest(
    ComplaintValidation.updateComplaintStatusValidationSchema,
  ),
  ComplaintControllers.updateComplaintStatus,
);
//staff can see his assigned complaints
router.get(
  '/my-assigned',
  auth(USER_ROLE.STAFF),
  ComplaintControllers.getMyAssignedComplaints,
);

//reject complaints
router.patch(
  '/:complaintId/reject',
  auth(USER_ROLE.ADMIN),
  validateRequest(
    ComplaintValidation.rejectComplaintValidationSchema,
  ),
  ComplaintControllers.rejectComplaint,
);
//complaints history
router.get(
  '/:complaintId/history',
  auth(USER_ROLE.ADMIN),
  ComplaintControllers.getComplaintHistory,
);

export const ComplaintRoutes = router;
