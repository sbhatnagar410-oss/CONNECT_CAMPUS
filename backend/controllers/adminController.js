
import User from '../models/User.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';

export async function overview(req, res) {
  const [
    students,
    recruiters,
    jobs,
    closedJobs,
    applications,
    selected,
    statusCounts,
    recruiterJobs
  ] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'recruiter' }),
    Job.countDocuments({ active: true }),
    Job.countDocuments({ active: false }),
    Application.countDocuments(),
    Application.countDocuments({ status: 'Selected' }),

    Application.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]),

    Job.aggregate([
      {
        $group: {
          _id: '$createdBy',
          openings: { $sum: 1 }
        }
      },
      {
        $sort: { openings: -1 }
      },
      {
        $limit: 5
      }
    ])
  ]);

  const statuses = [
    'Applied',
    'Under Review',
    'Shortlisted',
    'Rejected',
    'Selected'
  ];

  const applicationStatus = statuses.map(status => {
    const found = statusCounts.find(item => item._id === status);

    return {
      name: status,
      count: found ? found.count : 0
    };
  });

  const recruiterIds = recruiterJobs.map(item => item._id);

  const recruiterUsers = await User.find({
    _id: { $in: recruiterIds }
  }).select('name company');

  const topRecruiters = recruiterJobs.map(item => {
    const recruiter = recruiterUsers.find(
      user => String(user._id) === String(item._id)
    );

    return {
      name: recruiter?.name || 'Unknown recruiter',
      company: recruiter?.company || 'Company',
      openings: item.openings
    };
  });

  const recent = await Application.find()
    .populate('student', 'name')
    .populate('job', 'title company')
    .sort({ createdAt: -1 })
    .limit(6);

  const placementRate = applications
    ? Math.round((selected / applications) * 100)
    : 0;

  res.json({
    stats: {
      students,
      recruiters,
      jobs,
      closedJobs,
      applications,
      selected,
      placementRate
    },
    applicationStatus,
    topRecruiters,
    recent
  });
}

export async function users(req, res) {
  res.json({
    users: await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
  });
}

export async function changeRole(req, res) {
  if (String(req.user._id) === req.params.id) {
    return res.status(400).json({
      message: 'You cannot change your own role'
    });
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: 'User not found'
    });
  }

  if (!['student', 'recruiter', 'admin'].includes(req.body.role)) {
    return res.status(400).json({
      message: 'Invalid role'
    });
  }

  user.role = req.body.role;
  await user.save();

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

export async function allJobs(req, res) {
  res.json({
    jobs: await Job.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
  });
}
