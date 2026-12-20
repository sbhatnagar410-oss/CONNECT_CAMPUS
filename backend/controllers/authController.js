import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, department: user.department, graduationYear: user.graduationYear, cgpa: user.cgpa, skills: user.skills, resumeUrl: user.resumeUrl, company: user.company });
export async function register(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    if (role === 'admin') return res.status(403).json({ message: 'Admin accounts must be created by an existing administrator' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email is already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: role === 'recruiter' ? 'recruiter' : 'student' });
    res.status(201).json({ token: tokenFor(user._id), user: safeUser(user) });
  } catch (e) { res.status(500).json({ message: 'Could not create account' }); }
}
export async function login(req, res) {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) return res.status(401).json({ message: 'Incorrect email or password' });
  res.json({ token: tokenFor(user._id), user: safeUser(user) });
}
export async function me(req, res) { res.json({ user: safeUser(req.user) }); }
export async function updateProfile(req, res) {
  const allowed = ['name','phone','department','graduationYear','cgpa','skills','resumeUrl','company'];
  for (const key of allowed) if (req.body[key] !== undefined) req.user[key] = req.body[key];
  await req.user.save();
  res.json({ user: safeUser(req.user) });
}
