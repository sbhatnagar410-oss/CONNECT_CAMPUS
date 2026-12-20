
import Job from '../models/Job.js';
import Application from '../models/Application.js';

function calculateMatchScore(student, job) {
  // 1. Skills match: 50 marks
  const requiredSkills = (job.skills || [])
    .map(s => s.toLowerCase().trim())
    .filter(Boolean);

  const studentSkills = (student.skills || [])
    .map(s => s.toLowerCase().trim());

  let skillsScore = 50;

  if (requiredSkills.length > 0) {
    const matchedSkills = requiredSkills.filter(s =>
      studentSkills.includes(s)
    );

    skillsScore = Math.round(
      (matchedSkills.length / requiredSkills.length) * 50
    );
  }

  // 2. CGPA: 25 marks
  const minimumCgpa = Number(job.minCgpa) || 0;
  const studentCgpa = Number(student.cgpa) || 0;

  let cgpaScore = 25;

  if (minimumCgpa > 0) {
    cgpaScore = Math.round(
      Math.min(studentCgpa / minimumCgpa, 1) * 25
    );
  }

  // 3. Profile completeness: 15 marks
  const profileFields = [
    student.name,
    student.email,
    student.phone,
    student.department,
    student.graduationYear,
    student.resumeUrl
  ];

  const completedFields = profileFields.filter(value =>
    value !== undefined &&
    value !== null &&
    String(value).trim() !== ''
  ).length;

  const profileScore = Math.round(
    (completedFields / profileFields.length) * 15
  );

  // 4. Department eligibility: 10 marks
  const eligibleDepartments = (job.eligibleDepartments || [])
    .map(d => d.toLowerCase().trim())
    .filter(Boolean);

  let departmentScore = 10;

  if (
    eligibleDepartments.length > 0 &&
    !eligibleDepartments.includes(
      String(student.department || '').toLowerCase().trim()
    )
  ) {
    departmentScore = 0;
  }

  // Match score breakdown
  const breakdown = {
    skills: skillsScore,
    cgpa: cgpaScore,
    profileCompleteness: profileScore,
    department: departmentScore
  };

  const total = Object.values(breakdown).reduce(
    (sum, value) => sum + value,
    0
  );

  return {
    total,
    breakdown
  };
}

export async function listJobs(req, res) {
  const filter = { active: true };

  if (req.query.search) {
    filter.$or = [
      { title: new RegExp(req.query.search, 'i') },
      { company: new RegExp(req.query.search, 'i') },
      { location: new RegExp(req.query.search, 'i') }
    ];
  }

  if (req.query.type) {
    filter.type = req.query.type;
  }

  const jobs = await Job.find(filter)
    .populate('createdBy', 'name company')
    .sort({ createdAt: -1 });

  res.json({ jobs });
}
export async function getJob(req, res) {
  const job = await Job.findOne({
    _id: req.params.id,
    active: true
  }).populate('createdBy', 'name company');

  if (!job) {
    return res.status(404).json({
      message: 'Job not found'
    });
  }

  res.json({ job });
}
export async function createJob(req, res) {
  const { title, company, description } = req.body;

  if (!title || !company || !description) {
    return res.status(400).json({
      message: 'Title, company and description are required'
    });
  }

  const job = await Job.create({
    ...req.body,
    createdBy: req.user._id,
    skills: Array.isArray(req.body.skills)
      ? req.body.skills
      : String(req.body.skills || '')
          .split(',')
          .map(x => x.trim())
          .filter(Boolean),
    eligibleDepartments: Array.isArray(req.body.eligibleDepartments)
      ? req.body.eligibleDepartments
      : String(req.body.eligibleDepartments || '')
          .split(',')
          .map(x => x.trim())
          .filter(Boolean)
  });

  res.status(201).json({ job });
}

export async function myJobs(req, res) {
  res.json({
    jobs: await Job.find({
      createdBy: req.user._id
    }).sort({ createdAt: -1 })
  });
}

export async function deleteJob(req, res) {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({
      message: 'Job not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    String(job.createdBy) !== String(req.user._id)
  ) {
    return res.status(403).json({
      message: 'Not your job posting'
    });
  }

  job.active = false;
  await job.save();

  res.json({
    message: 'Job closed'
  });
}

export async function jobApplicants(req, res) {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({
      message: 'Job not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    String(job.createdBy) !== String(req.user._id)
  ) {
    return res.status(403).json({
      message: 'Not your job posting'
    });
  }

  const applications = await Application.find({
    job: job._id
  }).populate(
    'student',
    'name email phone department graduationYear cgpa skills resumeUrl'
  );

  const scoredApplications = applications.map(application => {
    const student = application.student?.toObject();

    const match = student
      ? calculateMatchScore(student, job)
      : {
          total: 0,
          breakdown: {
            skills: 0,
            cgpa: 0,
            profileCompleteness: 0,
            department: 0
          }
        };

    return {
      ...application.toObject(),
      matchScore: match.total,
      matchBreakdown: match.breakdown
    };
  });

  scoredApplications.sort(
    (a, b) => b.matchScore - a.matchScore
  );

  res.json({
    applications: scoredApplications
  });
}
