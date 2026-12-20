import { Router } from 'express';
import { protect, allow } from '../middleware/auth.js';
import { overview, users, changeRole, allJobs } from '../controllers/adminController.js';
const router = Router(); router.use(protect, allow('admin'));
router.get('/overview', overview); router.get('/users', users); router.patch('/users/:id/role', changeRole); router.get('/jobs', allJobs);
export default router;
