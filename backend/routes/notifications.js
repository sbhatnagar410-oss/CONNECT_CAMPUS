
import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import Notification from '../models/Notification.js';

const router = Router();

// Get all notifications
router.get('/', protect, async (req, res) => {
  const notifications = await Notification.find({
    recipient: req.user._id
  })
    .sort({ createdAt: -1 })
    .limit(30);

  const unreadCount = await Notification.countDocuments({
    recipient: req.user._id,
    read: false
  });

  res.json({ notifications, unreadCount });
});

// Mark one notification as read
router.patch('/:id/read', protect, async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    {
      _id: req.params.id,
      recipient: req.user._id
    },
    { read: true },
    { new: true }
  );

  if (!notification) {
    return res.status(404).json({
      message: 'Notification not found'
    });
  }

  res.json({ notification });
});

// Mark all notifications as read
router.patch('/read-all', protect, async (req, res) => {
  await Notification.updateMany(
    {
      recipient: req.user._id,
      read: false
    },
    { read: true }
  );

  res.json({ message: 'All notifications marked as read' });
});

export default router;
