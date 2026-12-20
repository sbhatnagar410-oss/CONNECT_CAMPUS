
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import Notification from '../models/Notification.js';

export async function apply(req, res) {
  const job = await Job.findById(req.params.jobId);

  if (!job || !job.active) {
    return res.status(404).json({ message: 'This job is no longer available' });
  }

  if (req.user.cgpa != null && req.user.cgpa < job.minCgpa) {
    return res.status(400).json({
      message: `Minimum CGPA for this role is ${job.minCgpa}`
    });
  }

  if (
    job.eligibleDepartments?.length &&
    req.user.department &&
    !job.eligibleDepartments.includes(req.user.department)
  ) {
    return res.status(400).json({
      message: 'Your department is not eligible for this role'
    });
  }

  try {
    const application = await Application.create({
      student: req.user._id,
      job: job._id
    });

    if (job.createdBy) {
      try {
        await Notification.create({
          recipient: job.createdBy,
          actor: req.user._id,
          type: 'new_application',
          message: `${req.user.name} applied for ${job.title}.`,
          link: '/my-jobs'
        });
      } catch (error) {
        console.error('Notification error:', error);
      }
    }

    res.status(201).json({
      application,
      message: 'Application submitted'
    });
  } catch {
    res.status(409).json({
      message: 'You have already applied for this job'
    });
  }
}

export async function myApplications(req, res) {
  const applications = await Application.find({
    student: req.user._id
  })
    .populate('job')
    .sort({ createdAt: -1 });

  res.json({ applications });
}

export async function updateStatus(req, res) {
  const application = await Application.findById(req.params.id)
    .populate('job');

  if (!application) {
    return res.status(404).json({
      message: 'Application not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    String(application.job.createdBy) !== String(req.user._id)
  ) {
    return res.status(403).json({
      message: 'Not authorized for this application'
    });
  }

  const statuses = [
    'Under Review',
    'Shortlisted',
    'Rejected',
    'Selected'
  ];

  if (!statuses.includes(req.body.status)) {
    return res.status(400).json({
      message: 'Invalid application status'
    });
  }

  const previousStatus = application.status;

  application.status = req.body.status;
  await application.save();

  if (previousStatus !== application.status) {
    try {
      await Notification.create({
        recipient: application.student,
        actor: req.user._id,
        type: 'application_status',
        message: `Your application for ${application.job.title} is now ${application.status}.`,
        link: '/applications'
      });
    } catch (error) {
      console.error('Notification error:', error);
    }
  }

  res.json({ application });
}
