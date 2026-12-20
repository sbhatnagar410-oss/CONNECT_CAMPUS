import mongoose from 'mongoose';
const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  location: { type: String, default: 'Not specified' },
  type: { type: String, enum: ['Full-time', 'Internship', 'Part-time'], default: 'Full-time' },
  description: { type: String, required: true },
  skills: [String],
  minCgpa: { type: Number, default: 0 },
  eligibleDepartments: [String],
  packageLpa: Number,
  deadline: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('Job', jobSchema);
