import { Router } from 'express';
import { protect, allow } from '../middleware/auth.js';
import {
  listJobs,
  getJob,
  createJob,
  myJobs,
  deleteJob,
  jobApplicants
} from '../controllers/jobController.js';

const router = Router();

router.get('/', listJobs);
router.get('/mine', protect, allow('recruiter', 'admin'), myJobs);
router.get('/:id', getJob);
router.post('/', protect, allow('recruiter', 'admin'), createJob);
router.get('/:id/applicants', protect, allow('recruiter', 'admin'), jobApplicants);
router.delete('/:id', protect, allow('recruiter', 'admin'), deleteJob);

export default router;