
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  GraduationCap,
  IndianRupee,
  Clock3,
  CheckCircle2,
  Sparkles,
  Send
} from 'lucide-react';

import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);
        setJob(response.data.job);
      } catch (error) {
        setMessage(error.response?.data?.message || 'Unable to load this job.');
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const apply = async () => {
    setApplying(true);
    setMessage('');

    try {
      const response = await api.post(`/applications/${id}`);
      setMessage(response.data.message || 'Application submitted successfully!');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to submit your application.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="job-details-loading">
        <div className="job-details-spinner"></div>
        Loading job details...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-details-not-found">
        <BriefcaseBusiness size={42} />
        <h2>Job not found</h2>
        <p>{message || 'This job may have been removed or closed.'}</p>
        <Link to="/jobs" className="job-details-back-button">
          <ArrowLeft size={17} /> Back to jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <button
        className="job-details-back-link"
        onClick={() => navigate('/jobs')}
      >
        <ArrowLeft size={18} />
        Back to jobs
      </button>

      <div className="job-details-layout">
        <main className="job-details-main">
          <section className="job-details-header">
            <div className="job-details-company-logo">
              {(job.company || 'C').charAt(0).toUpperCase()}
            </div>

            <div className="job-details-company-info">
              <span className="job-details-eyebrow">JOB OPPORTUNITY</span>
              <h1>{job.title}</h1>
              <h3>
                <Building2 size={17} />
                {job.company}
              </h3>
            </div>

            <span className="job-details-type">{job.type || 'Full-time'}</span>
          </section>

          <section className="job-details-info-grid">
            <div className="job-details-info-item">
              <MapPin size={19} />
              <div>
                <span>Location</span>
                <strong>{job.location || 'Not specified'}</strong>
              </div>
            </div>

            <div className="job-details-info-item">
              <BriefcaseBusiness size={19} />
              <div>
                <span>Employment</span>
                <strong>{job.employment || job.type || 'Not specified'}</strong>
              </div>
            </div>

            <div className="job-details-info-item">
              <IndianRupee size={19} />
              <div>
                <span>Package</span>
                <strong>
                  {job.packageLpa ? `${job.packageLpa} LPA` : 'Not disclosed'}
                </strong>
              </div>
            </div>

            <div className="job-details-info-item">
              <CalendarDays size={19} />
              <div>
                <span>Application deadline</span>
                <strong>
                  {job.deadline
                    ? new Date(job.deadline).toLocaleDateString('en-IN')
                    : 'Open until filled'}
                </strong>
              </div>
            </div>
          </section>

          <section className="job-details-section">
            <div className="job-details-section-heading">
              <div className="job-details-section-icon">
                <BriefcaseBusiness size={19} />
              </div>
              <h2>About this role</h2>
            </div>

            <p className="job-details-description">
              {job.description || 'No job description provided.'}
            </p>
          </section>

          <section className="job-details-section">
            <div className="job-details-section-heading">
              <div className="job-details-section-icon">
                <Sparkles size={19} />
              </div>
              <h2>Required skills</h2>
            </div>

            {job.skills?.length ? (
              <div className="job-details-skills">
                {job.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            ) : (
              <p className="job-details-muted">No specific skills listed.</p>
            )}
          </section>

          <section className="job-details-section">
            <div className="job-details-section-heading">
              <div className="job-details-section-icon">
                <GraduationCap size={19} />
              </div>
              <h2>Eligibility criteria</h2>
            </div>

            <div className="job-details-eligibility">
              <div>
                <span>Minimum CGPA</span>
                <strong>{job.minCgpa || 'Not specified'}</strong>
              </div>

              <div>
                <span>Eligible departments</span>
                <strong>
                  {job.eligibleDepartments?.length
                    ? job.eligibleDepartments.join(', ')
                    : 'All departments'}
                </strong>
              </div>
            </div>
          </section>
        </main>

        <aside className="job-details-sidebar">
          <div className="job-details-apply-card">
            <span className="job-details-eyebrow">READY TO APPLY?</span>
            <h2>Take the next step in your career.</h2>
            <p>
              Submit your application and get closer to your dream opportunity.
            </p>

            {message && (
              <div className="job-details-message">
                {message}
              </div>
            )}

            {user?.role === 'student' && (
              <button
                className="job-details-apply-button"
                onClick={apply}
                disabled={applying}
              >
                <Send size={17} />
                {applying ? 'Applying...' : 'Apply for this job'}
              </button>
            )}

            <div className="job-details-secure-note">
              <CheckCircle2 size={16} />
              Your application is handled securely.
            </div>
          </div>

          <div className="job-details-posted-card">
            <div className="job-details-posted-icon">
              <Clock3 size={20} />
            </div>
            <div>
              <span>Posted on</span>
              <strong>
                {job.createdAt
                  ? new Date(job.createdAt).toLocaleDateString('en-IN')
                  : 'Recently'}
              </strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
