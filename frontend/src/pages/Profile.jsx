
import { useEffect, useMemo, useState } from 'react';
import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  CalendarDays,
  Award,
  Code2,
  FileText,
  Link as LinkIcon,
  Save,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  BriefcaseBusiness
} from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, refresh } = useAuth();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: '',
    graduationYear: '',
    cgpa: '',
    skills: '',
    resumeUrl: '',
    company: ''
  });

  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: user.name || '',
      phone: user.phone || '',
      department: user.department || '',
      graduationYear: user.graduationYear || '',
      cgpa: user.cgpa ?? '',
      skills: (user.skills || []).join(', '),
      resumeUrl: user.resumeUrl || '',
      company: user.company || ''
    });
  }, [user]);

  const isStudent = user.role === 'student';

  const skills = useMemo(
    () => form.skills.split(',').map(s => s.trim()).filter(Boolean),
    [form.skills]
  );

  const completionFields = isStudent
    ? [form.name, user.email, form.phone, form.department, form.graduationYear, form.cgpa, form.skills, form.resumeUrl]
    : [form.name, user.email, form.phone, form.company];

  const completion = Math.round(
    completionFields.filter(value => String(value).trim() !== '').length /
    completionFields.length * 100
  );

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  const submit = async e => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await api.put('/auth/profile', {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        graduationYear: form.graduationYear
          ? Number(form.graduationYear)
          : undefined,
        cgpa: form.cgpa !== ''
          ? Number(form.cgpa)
          : undefined
      });

      await refresh();
      setMessage('Profile saved successfully.');
    } catch (e) {
      setMessage(e.response?.data?.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  const Field = ({ label, name, placeholder, type = 'text', icon: Icon, ...props }) => (
    <div className="profile-field">
      <label htmlFor={name}>{label}</label>
      <div className="profile-input-wrap">
        {Icon && <Icon size={17} />}
        <input
          id={name}
          type={type}
          name={name}
          value={form[name]}
          onChange={change}
          placeholder={placeholder}
          {...props}
        />
      </div>
    </div>
  );

  return (
    <div className="profile-page">

      <section className="profile-hero">
        <div className="profile-hero-content">
          <div className="profile-eyebrow">
            <Sparkles size={14} />
            ACCOUNT MANAGEMENT
          </div>

          <h1>Build your <span>professional identity.</span></h1>

          <p>
            Keep your information updated and make it easier for
            recruiters to discover your potential.
          </p>

          <div className="profile-hero-tags">
            <span><CheckCircle2 size={14} /> Your information</span>
            <span><BriefcaseBusiness size={14} /> Career readiness</span>
          </div>
        </div>

        <div className="profile-avatar-area">
          <div className="profile-avatar-glow"></div>
          <div className="profile-avatar">
            <UserRound size={43} />
          </div>
          <div className="profile-avatar-check">
            <CheckCircle2 size={17} />
          </div>
          <div className="profile-avatar-name">
            {form.name || 'Your Name'}
          </div>
          <div className="profile-avatar-role">
            {user.role || 'Member'}
          </div>
        </div>
      </section>

      <div className="profile-overview-grid">

        <section className="profile-completion-card">
          <div className="profile-card-top">
            <div>
              <span className="profile-kicker">PROFILE STRENGTH</span>
              <h2>Profile completion</h2>
            </div>
            <div className="profile-completion-icon">
              <Award size={21} />
            </div>
          </div>

          <div className="profile-progress-area">
            <div className="profile-progress-number">
              <strong>{completion}%</strong>
              <span>completed</span>
            </div>

            <div className="profile-progress-track">
              <div
                className="profile-progress-fill"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>

          <p>
            {completion === 100
              ? 'Excellent! Your profile has all the key information.'
              : 'Complete the missing details to build a stronger professional profile.'}
          </p>
        </section>

        <section className="profile-contact-card">
          <span className="profile-kicker">ACCOUNT INFORMATION</span>
          <h2>Contact details</h2>

          <div className="profile-contact-item">
            <div><Mail size={17} /></div>
            <span>
              <small>Email address</small>
              <strong>{user.email}</strong>
            </span>
          </div>

          <div className="profile-contact-item">
            <div><Phone size={17} /></div>
            <span>
              <small>Phone number</small>
              <strong>{form.phone || 'Not added yet'}</strong>
            </span>
          </div>
        </section>

      </div>

      <form className="profile-form" onSubmit={submit}>

        <section className="profile-section">
          <div className="profile-section-heading">
            <div className="profile-section-icon">
              <UserRound size={19} />
            </div>
            <div>
              <h2>Personal information</h2>
              <p>Your basic account and contact details.</p>
            </div>
          </div>

          <div className="profile-fields-grid">
            <Field
              label="Full name"
              name="name"
              placeholder="Enter your full name"
              icon={UserRound}
              required
            />

            <div className="profile-field">
              <label>Email address</label>
              <div className="profile-input-wrap profile-disabled">
                <Mail size={17} />
                <input value={user.email || ''} disabled />
              </div>
              <small className="profile-hint">Email cannot be changed here.</small>
            </div>

            <Field
              label="Phone number"
              name="phone"
              placeholder="Enter phone number"
              icon={Phone}
            />

            {isStudent ? (
              <Field
                label="Department"
                name="department"
                placeholder="e.g. Computer Science"
                icon={GraduationCap}
              />
            ) : (
              <Field
                label="Company name"
                name="company"
                placeholder="Enter company name"
                icon={Building2}
              />
            )}
          </div>
        </section>

        {isStudent && (
          <>
            <section className="profile-section">
              <div className="profile-section-heading">
                <div className="profile-section-icon">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h2>Academic information</h2>
                  <p>Help recruiters understand your educational background.</p>
                </div>
              </div>

              <div className="profile-fields-grid">
                <Field
                  label="Graduation year"
                  name="graduationYear"
                  placeholder="e.g. 2027"
                  icon={CalendarDays}
                  type="number"
                  min="2000"
                  max="2100"
                />

                <Field
                  label="CGPA (out of 10)"
                  name="cgpa"
                  placeholder="e.g. 8.2"
                  icon={Award}
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                />
              </div>
            </section>

            <section className="profile-section">
              <div className="profile-section-heading">
                <div className="profile-section-icon">
                  <Code2 size={20} />
                </div>
                <div>
                  <h2>Skills and expertise</h2>
                  <p>Highlight the technologies and skills you know.</p>
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="skills">Your skills</label>
                <div className="profile-input-wrap">
                  <Code2 size={17} />
                  <input
                    id="skills"
                    name="skills"
                    value={form.skills}
                    onChange={change}
                    placeholder="C++, React, Python, Java..."
                  />
                </div>
                <small className="profile-hint">
                  Separate each skill with a comma.
                </small>
              </div>

              {skills.length > 0 && (
                <div className="profile-skill-preview">
                  <span>SKILL PREVIEW</span>
                  <div className="profile-skill-tags">
                    {skills.map((skill, index) => (
                      <span key={`${skill}-${index}`}>{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section className="profile-section">
              <div className="profile-section-heading">
                <div className="profile-section-icon">
                  <FileText size={20} />
                </div>
                <div>
                  <h2>Resume and documents</h2>
                  <p>Share your resume link with potential recruiters.</p>
                </div>
              </div>

              <Field
                label="Resume URL"
                name="resumeUrl"
                placeholder="https://drive.google.com/..."
                icon={LinkIcon}
                type="url"
              />

              {form.resumeUrl && (
                <a
                  className="profile-resume-preview"
                  href={form.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="profile-resume-icon">
                    <FileText size={21} />
                  </div>
                  <span>
                    <strong>Resume link added</strong>
                    <small>Open your resume in a new tab</small>
                  </span>
                  <ExternalLink size={17} />
                </a>
              )}
            </section>
          </>
        )}

        {message && (
          <div className={`profile-message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message.includes('successfully')
              ? <CheckCircle2 size={17} />
              : <XCircleIcon />}
            {message}
          </div>
        )}

        <div className="profile-save-area">
          <div>
            <strong>Ready to update your profile?</strong>
            <span>Your changes will be saved to your account.</span>
          </div>

          <button
            type="submit"
            className="profile-save-button"
            disabled={saving}
          >
            <Save size={17} />
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>

      </form>
    </div>
  );
}

function XCircleIcon() {
  return <span className="profile-error-icon">!</span>;
}
