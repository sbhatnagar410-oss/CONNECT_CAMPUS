
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BriefcaseBusiness,
  Users,
  FileText,
  Award,
  ArrowRight,
  Plus,
  Building2,
  CalendarDays,
  TrendingUp,
  Sparkles,
  Clock3,
  CheckCircle2,
  Target,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Empty, Status } from '../components/Shared';

function DashboardStat({ label, value, icon: Icon, tone = 'purple', note }) {
  return (
    <div className="pro-stat-card">
      <div className={`pro-stat-icon ${tone}`}>
        <Icon size={21} />
      </div>
      <div className="pro-stat-content">
        <span>{label}</span>
        <h2>{value ?? '—'}</h2>
        {note && <small>{note}</small>}
      </div>
      <div className="pro-stat-decoration">
        <TrendingUp size={19} />
      </div>
    </div>
  );
}

function SectionHeader({ title, description, action }) {
  return (
    <div className="pro-section-header">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function AnalyticsStatus({ item, total }) {
  const percentage = total > 0
    ? Math.round((item.count / total) * 100)
    : 0;

  return (
    <div className="analytics-status-item">
      <div className="analytics-status-top">
        <span>{item.name}</span>
        <strong>{item.count}</strong>
      </div>

      <div className="analytics-bar">
        <div
          className={`analytics-bar-fill ${item.name.toLowerCase().replace(' ', '-')}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <small>{percentage}% of applications</small>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [apps, setApps] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');

        if (user.role === 'admin') {
          const r = await api.get('/admin/overview');
          setData(r.data);
        } else if (user.role === 'student') {
          const [a, j] = await Promise.all([
            api.get('/applications/mine'),
            api.get('/jobs')
          ]);

          setApps(a.data.applications || []);
          setJobs(j.data.jobs || []);
        } else {
          const j = await api.get('/jobs/mine');
          setJobs(j.data.jobs || []);
        }
      } catch (e) {
        setError(e.response?.data?.message || 'Could not load dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (user) load();
  }, [user]);

  const firstName = user?.name?.split(' ')[0] || 'there';

  const studentShortlisted = apps.filter(
    a => a.status === 'Shortlisted'
  ).length;

  const studentSelected = apps.filter(
    a => a.status === 'Selected'
  ).length;

  const totalApplicants = jobs.reduce(
    (total, job) => total + (job.applicantCount || 0),
    0
  );

  const activeJobs = jobs.filter(job => job.active).length;
  const recentJobs = jobs.slice(0, 4);

  const adminStats = data?.stats || {};
  const applicationStatus = data?.applicationStatus || [];
  const topRecruiters = data?.topRecruiters || [];
  const totalApplications = adminStats.applications || 0;

  const greetingDescription = {
    student: 'Your next opportunity could be closer than you think.',
    recruiter: 'Build your team with the right talent.',
    admin: 'Here is an overview of your placement ecosystem.'
  };

  return (
    <>
      <div className="pro-dashboard-hero">
        <div className="pro-hero-content">
          <div className="pro-hero-label">
            <Sparkles size={14} />
            YOUR WORKSPACE
          </div>

          <h1>
            Welcome back, {firstName}
            <span className="pro-wave"> 👋</span>
          </h1>

          <p>{greetingDescription[user.role]}</p>

          <div className="pro-hero-bottom">
            <span>
              <span className="pro-online-dot"></span>
              Your workspace is ready
            </span>

            <span className="pro-hero-date">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </span>
          </div>
        </div>

        <div className="pro-hero-decoration">
          <div className="pro-orbit orbit-one"></div>
          <div className="pro-orbit orbit-two"></div>
          <div className="pro-orbit orbit-three"></div>
          <div className="pro-hero-symbol">
            <BriefcaseBusiness size={46} strokeWidth={1.4} />
          </div>
          <Sparkles className="pro-sparkle sparkle-one" size={22} />
          <Sparkles className="pro-sparkle sparkle-two" size={15} />
        </div>

        {user.role === 'student' && (
          <button className="pro-hero-button" onClick={() => nav('/jobs')}>
            Explore jobs <ArrowRight size={17} />
          </button>
        )}

        {user.role === 'recruiter' && (
          <button className="pro-hero-button" onClick={() => nav('/post-job')}>
            <Plus size={17} /> Post a job
          </button>
        )}
      </div>

      {error && <div className="error-box">{error}</div>}

      {loading ? (
        <div className="pro-loading">
          <div className="pro-loader"></div>
          <p>Preparing your dashboard...</p>
        </div>
      ) : (
        <>
          {/* ADMIN DASHBOARD */}
          {user.role === 'admin' && (
            <div className="admin-dashboard">

              <div className="admin-overview-heading">
                <div>
                  <span>ADMIN CONTROL CENTER</span>
                  <h2>Platform overview</h2>
                  <p>
                    Monitor your CampusConnect ecosystem and placement activity.
                  </p>
                </div>

                <div className="admin-live-indicator">
                  <i></i> Platform overview
                </div>
              </div>

              <div className="admin-stats-grid">
                <DashboardStat
                  label="Total students"
                  value={adminStats.students}
                  icon={Users}
                  tone="purple"
                  note="Registered students"
                />

                <DashboardStat
                  label="Recruiters"
                  value={adminStats.recruiters}
                  icon={Building2}
                  tone="orange"
                  note="Registered recruiters"
                />

                <DashboardStat
                  label="Active openings"
                  value={adminStats.jobs}
                  icon={BriefcaseBusiness}
                  tone="blue"
                  note="Available opportunities"
                />

                <DashboardStat
                  label="Applications"
                  value={adminStats.applications}
                  icon={FileText}
                  tone="pink"
                  note="Total submissions"
                />

                <DashboardStat
                  label="Selected candidates"
                  value={adminStats.selected}
                  icon={Award}
                  tone="green"
                  note="Successful selections"
                />
              </div>

              {/* PLACEMENT ANALYTICS */}
              <div className="analytics-highlight-grid">

                <section className="analytics-placement-card">
                  <div className="analytics-card-heading">
                    <div className="analytics-icon">
                      <Target size={21} />
                    </div>
                    <span>PLACEMENT SUCCESS</span>
                  </div>

                  <div className="analytics-placement-number">
                    {adminStats.placementRate ?? 0}%
                  </div>

                  <h3>Application selection rate</h3>

                  <p>
                    Percentage of all submitted applications that reached
                    Selected status.
                  </p>

                  <div className="analytics-placement-footer">
                    <span>
                      <CheckCircle2 size={16} />
                      {adminStats.selected || 0} selected
                    </span>

                    <span>
                      {totalApplications} total applications
                    </span>
                  </div>
                </section>

                <section className="analytics-status-card">
                  <div className="analytics-section-heading">
                    <div>
                      <span>APPLICATION INSIGHTS</span>
                      <h3>Application status</h3>
                      <p>Current distribution of applications.</p>
                    </div>
                    <BarChart3 size={23} />
                  </div>

                  {applicationStatus.length ? (
                    <div className="analytics-status-list">
                      {applicationStatus.map(item => (
                        <AnalyticsStatus
                          key={item.name}
                          item={item}
                          total={totalApplications}
                        />
                      ))}
                    </div>
                  ) : (
                    <Empty title="No application data yet" />
                  )}
                </section>
              </div>

              {/* RECRUITMENT OVERVIEW */}
              <div className="analytics-recruitment-grid">

                <section className="analytics-recruitment-card">
                  <div className="analytics-section-heading">
                    <div>
                      <span>RECRUITMENT OVERVIEW</span>
                      <h3>Platform activity</h3>
                      <p>Current recruitment ecosystem.</p>
                    </div>
                    <TrendingUp size={23} />
                  </div>

                  <div className="analytics-metric-list">
                    <div>
                      <span><Users size={17} /> Registered students</span>
                      <strong>{adminStats.students ?? 0}</strong>
                    </div>

                    <div>
                      <span><Building2 size={17} /> Registered recruiters</span>
                      <strong>{adminStats.recruiters ?? 0}</strong>
                    </div>

                    <div>
                      <span><BriefcaseBusiness size={17} /> Active openings</span>
                      <strong>{adminStats.jobs ?? 0}</strong>
                    </div>

                    <div>
                      <span><Clock3 size={17} /> Closed openings</span>
                      <strong>{adminStats.closedJobs ?? 0}</strong>
                    </div>

                    <div>
                      <span><FileText size={17} /> Total applications</span>
                      <strong>{adminStats.applications ?? 0}</strong>
                    </div>
                  </div>
                </section>

                <section className="analytics-recruiters-card">
                  <div className="analytics-section-heading">
                    <div>
                      <span>TOP RECRUITERS</span>
                      <h3>Most active recruiters</h3>
                      <p>Ranked by number of job openings posted.</p>
                    </div>
                    <Award size={23} />
                  </div>

                  {topRecruiters.length ? (
                    <div className="analytics-recruiter-list">
                      {topRecruiters.map((recruiter, index) => (
                        <div className="analytics-recruiter-row" key={`${recruiter.name}-${index}`}>
                          <div className="analytics-recruiter-rank">
                            {index + 1}
                          </div>

                          <div className="analytics-recruiter-avatar">
                            {(recruiter.company?.[0] || recruiter.name?.[0] || 'R').toUpperCase()}
                          </div>

                          <div className="analytics-recruiter-info">
                            <strong>{recruiter.company}</strong>
                            <span>{recruiter.name}</span>
                          </div>

                          <div className="analytics-recruiter-count">
                            <strong>{recruiter.openings}</strong>
                            <small>Openings</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Empty title="No recruiter activity yet" />
                  )}
                </section>
              </div>

              {/* RECENT APPLICATIONS */}
              <section className="admin-activity-panel">
                <div className="admin-activity-heading">
                  <div>
                    <span>PLATFORM ACTIVITY</span>
                    <h3>Recent applications</h3>
                    <p>
                      Keep track of the latest student applications.
                    </p>
                  </div>

                  <div className="admin-activity-icon">
                    <TrendingUp size={21} />
                  </div>
                </div>

                {data?.recent?.length ? (
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>STUDENT</th>
                          <th>POSITION</th>
                          <th>COMPANY</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>

                      <tbody>
                        {data.recent.map(a => (
                          <tr key={a._id}>
                            <td>
                              <div className="admin-table-person">
                                <div className="admin-table-avatar">
                                  {a.student?.name?.[0] || 'S'}
                                </div>

                                <div>
                                  <b>{a.student?.name || 'Student'}</b>
                                  <small>Student applicant</small>
                                </div>
                              </div>
                            </td>

                            <td>
                              <strong>{a.job?.title || 'Position'}</strong>
                            </td>

                            <td>{a.job?.company || 'Company'}</td>

                            <td>
                              <Status value={a.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <Empty title="No applications yet" />
                )}

                <div className="admin-activity-footer">
                  <span>
                    <Clock3 size={14} />
                    Latest placement activity
                  </span>
                  <span>CampusConnect Administration</span>
                </div>
              </section>
            </div>
          )}

          {/* STUDENT DASHBOARD */}
          {user.role === 'student' && (
            <>
              <div className="pro-section-intro">
                <div>
                  <span className="pro-section-kicker">YOUR PROGRESS</span>
                  <h2>Your placement journey</h2>
                  <p>
                    A quick look at your applications and opportunities.
                  </p>
                </div>
              </div>

              <div className="pro-stats-grid">
                <DashboardStat
                  label="Applications sent"
                  value={apps.length}
                  icon={FileText}
                  tone="purple"
                  note="Total submitted applications"
                />

                <DashboardStat
                  label="Shortlisted"
                  value={studentShortlisted}
                  icon={Award}
                  tone="green"
                  note="Applications shortlisted"
                />

                <DashboardStat
                  label="Selected"
                  value={studentSelected}
                  icon={CheckCircle2}
                  tone="blue"
                  note="Successful selections"
                />

                <DashboardStat
                  label="Available openings"
                  value={jobs.length}
                  icon={BriefcaseBusiness}
                  tone="orange"
                  note="Explore available jobs"
                />
              </div>

              <div className="pro-content-grid">
                <section className="pro-panel">
                  <SectionHeader
                    title="Recent applications"
                    description="Keep track of your application progress."
                    action={
                      <button className="pro-text-link" onClick={() => nav('/applications')}>
                        View all <ArrowRight size={16} />
                      </button>
                    }
                  />

                  {apps.length ? (
                    <div className="pro-application-list">
                      {apps.slice(0, 5).map(a => (
                        <div className="pro-application-row" key={a._id}>
                          <div className="pro-company-avatar">
                            {(a.job?.company?.[0] || 'C').toUpperCase()}
                          </div>

                          <div className="pro-application-info">
                            <b>{a.job?.title || 'Position'}</b>
                            <span>{a.job?.company || 'Company'}</span>
                            <small>
                              <Clock3 size={12} />
                              Applied {new Date(a.createdAt).toLocaleDateString('en-IN')}
                            </small>
                          </div>

                          <Status value={a.status} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Empty
                      title="Your journey starts here"
                      text="Apply to a role and your application progress will appear here."
                    />
                  )}
                </section>

                <aside className="pro-opportunity-card">
                  <div className="pro-opportunity-icon">
                    <Sparkles size={25} />
                  </div>

                  <span className="pro-section-kicker">YOUR NEXT CHAPTER</span>
                  <h3>Big opportunities start with one small step.</h3>

                  <p>
                    Discover new openings, find companies that match your
                    ambitions and take the next step in your career.
                  </p>

                  <div className="pro-opportunity-number">
                    <BriefcaseBusiness size={19} />
                    <div>
                      <b>{jobs.length} opportunities</b>
                      <span>Currently available</span>
                    </div>
                  </div>

                  <button className="pro-primary-button" onClick={() => nav('/jobs')}>
                    Discover opportunities <ArrowRight size={17} />
                  </button>
                </aside>
              </div>
            </>
          )}

          {/* RECRUITER DASHBOARD */}
          {user.role === 'recruiter' && (
            <>
              <div className="pro-section-intro">
                <div>
                  <span className="pro-section-kicker">
                    RECRUITMENT OVERVIEW
                  </span>
                  <h2>Your hiring activity</h2>
                  <p>
                    Manage your openings and discover potential candidates.
                  </p>
                </div>
              </div>

              <div className="pro-stats-grid">
                <DashboardStat
                  label="Your job openings"
                  value={jobs.length}
                  icon={BriefcaseBusiness}
                  tone="purple"
                  note="Total published roles"
                />

                <DashboardStat
                  label="Total applicants"
                  value={totalApplicants}
                  icon={Users}
                  tone="orange"
                  note="Candidates who applied"
                />

                <DashboardStat
                  label="Active listings"
                  value={activeJobs}
                  icon={Building2}
                  tone="green"
                  note="Currently accepting applications"
                />
              </div>

              <section className="pro-panel">
                <SectionHeader
                  title="Your recent openings"
                  description="Manage your job listings and review applicants."
                  action={
                    <button className="pro-text-link" onClick={() => nav('/my-jobs')}>
                      View all <ArrowRight size={16} />
                    </button>
                  }
                />

                {jobs.length ? (
                  <div className="pro-job-list">
                    {recentJobs.map(j => (
                      <div className="pro-job-row" key={j._id}>
                        <div className="pro-job-icon">
                          <Building2 size={22} />
                        </div>

                        <div className="pro-job-info">
                          <b>{j.title}</b>
                          <span>
                            {j.company}
                            <span className="pro-dot-separator"> · </span>
                            {j.location}
                          </span>
                        </div>

                        <div className="pro-job-meta">
                          <span className="pro-job-type">{j.type}</span>

                          <span className={j.active ? 'pro-active-label' : 'pro-inactive-label'}>
                            <span></span>
                            {j.active ? 'Active' : 'Inactive'}
                          </span>
                        </div>

                        <button className="pro-manage-button" onClick={() => nav('/my-jobs')}>
                          Manage <ArrowRight size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty
                    title="No roles posted yet"
                    text="Publish your first opening to start receiving applications."
                  />
                )}

                <button className="pro-add-job-button" onClick={() => nav('/post-job')}>
                  <Plus size={17} /> Create another opening
                </button>
              </section>
            </>
          )}

          <div className="pro-dashboard-footer">
            <div className="pro-footer-icon">
              <Sparkles size={16} />
            </div>

            <span>
              CampusConnect helps bring students and opportunities together.
            </span>

            <span className="pro-footer-version">CAMPUSCONNECT</span>
          </div>
        </>
      )}
    </>
  );
}
