import { Router } from 'express';
import { protect, allow } from '../middleware/auth.js';
import { apply, myApplications, updateStatus } from '../controllers/applicationController.js';
const router = Router();
router.get('/mine', protect, allow('student'), myApplications); router.post('/:jobId', protect, allow('student'), apply); router.patch('/:id/status', protect, allow('recruiter','admin'), updateStatus);
export default router;
