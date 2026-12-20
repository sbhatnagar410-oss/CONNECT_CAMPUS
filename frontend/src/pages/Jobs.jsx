
import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Building2,
  Clock3,
  CalendarDays,
  Sparkles
} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import api from '../api';
import {PageHeading, Empty, Status} from '../components/Shared';

export function Jobs() {
  const {user} = useAuth();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);

    return api.get('/jobs', {params: {search, type}})
      .then(r => setJobs(r.data.jobs || []))
      .catch(() => setMessage('Unable to load jobs'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [search, type]);

  const apply = async id => {
    setBusy(id);
    setMessage('');

    try {
      const r = await api.post(`/applications/${id}`);
      setMessage(r.data.message);
    } catch(e) {
      setMessage(e.response?.data?.message || 'Could not apply');
    } finally {
      setBusy('');
    }
  };

  return <>
    <div className="jobs-welcome">
      <div>
        <div className="jobs-welcome-label">
          <Sparkles size={14}/> CAREER OPPORTUNITIES
        </div>

        <h1>Find work that moves you forward.</h1>

        <p>
          Discover exciting roles, explore companies and take the next
          step towards your dream career.
        </p>

        <div className="jobs-welcome-info">
          <span><BriefcaseBusiness size={15}/> Explore opportunities</span>
          <span><Building2 size={15}/> Discover companies</span>
        </div>
      </div>

      <div className="jobs-welcome-art">
        <div className="jobs-art-circle">
          <BriefcaseBusiness size={58}/>
        </div>
        <Sparkles className="jobs-art-sparkle one" size={24}/>
        <Sparkles className="jobs-art-sparkle two" size={17}/>
      </div>
    </div>

    <div className="jobs-section-heading">
      <div>
        <span className="pro-section-kicker">EXPLORE AND APPLY</span>
        <h2>Discover your next opportunity</h2>
        <p>Find positions that match your interests and skills.</p>
      </div>

      <div className="jobs-result-count">
        <BriefcaseBusiness size={16}/>
        {jobs.length} opportunities
      </div>
    </div>

    <div className="pro-job-search">
      <div className="pro-search-input">
        <Search size={19}/>
        <input
          placeholder="Search job title, company or location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="pro-filter-select">
        <BriefcaseBusiness size={17}/>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">All job types</option>
          <option>Full-time</option>
          <option>Internship</option>
          <option>Part-time</option>
        </select>
      </div>
    </div>

    {message && <div className="notice-box">{message}</div>}

    {loading ? (
      <div className="pro-loading">
        <div className="pro-loader"></div>
        <p>Finding opportunities for you...</p>
      </div>
    ) : jobs.length ? (
      <div className="pro-jobs-grid">
        {jobs.map(j => (
          <article className="pro-job-card" key={j._id}>
            <div className="pro-job-card-top">
              <div className="pro-job-company">
                <div className="pro-job-company-logo">
                  {(j.company?.[0] || 'C').toUpperCase()}
                </div>

                <div>
                  <b>{j.company}</b>
                  <span><Building2 size={12}/> Company opportunity</span>
                </div>
              </div>

              <span className="pro-job-type-badge">{j.type}</span>
            </div>

            <div className="pro-job-card-title">
              <h3>{j.title}</h3>
              <span className="pro-job-location">
                <MapPin size={14}/> {j.location || 'Location not specified'}
              </span>
            </div>

            <div className="pro-job-highlights">
              <div>
                <span className="pro-highlight-icon">
                  <BriefcaseBusiness size={16}/>
                </span>
                <div>
                  <small>Employment</small>
                  <b>{j.type}</b>
                </div>
              </div>

              <div>
                <span className="pro-highlight-icon salary">
                  <Sparkles size={16}/>
                </span>
                <div>
                  <small>Package</small>
                  <b>{j.packageLpa > 0 ? `₹${j.packageLpa} LPA` : 'Not disclosed'}</b>
                </div>
              </div>
            </div>

            <p className="pro-job-description">{j.description}</p>

            <div className="pro-job-skills">
              <span className="pro-job-skills-label">REQUIRED SKILLS</span>

              <div>
                {(j.skills || []).length ? (
                  j.skills.slice(0, 5).map(s => (
                    <span key={s}>{s}</span>
                  ))
                ) : (
                  <span>Skills not specified</span>
                )}
              </div>
            </div>

            <div className="pro-job-card-footer">
              <div className="pro-job-deadline">
                {j.deadline ? (
                  <>
                    <CalendarDays size={14}/>
                    <span>
                      Deadline: {new Date(j.deadline).toLocaleDateString('en-IN')}
                    </span>
                  </>
                ) : (
                  <>
                    <Clock3 size={14}/>
                    <span>Applications open</span>
                  </>
                )}
              </div>

              <div className="pro-job-card-actions">
                <Link
                  to={`/jobs/${j._id}`}
                  className="pro-view-details-button"
                >
                  View details
                  <ArrowUpRight size={17}/>
                </Link>

                {user.role === 'student' ? (
                  <button
                    className="pro-apply-button"
                    onClick={() => apply(j._id)}
                    disabled={busy === j._id}
                  >
                    {busy === j._id ? 'Applying...' : 'Apply now'}
                    <ArrowUpRight size={17}/>
                  </button>
                ) : (
                  <span className="pro-eligibility">
                    {j.minCgpa ? `Minimum CGPA: ${j.minCgpa}` : 'Open eligibility'}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    ) : (
      <div className="pro-jobs-empty">
        <Empty
          title="No matching opportunities"
          text="Try changing your search or selecting another job type."
        />
      </div>
    )}
  </>;
}

export function PostJob() {
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    skills: '',
    minCgpa: '',
    eligibleDepartments: '',
    packageLpa: '',
    deadline: ''
  });

  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const change = e => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      await api.post('/jobs', form);
      setMessage('Job opening published successfully.');

      setForm({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        description: '',
        skills: '',
        minCgpa: '',
        eligibleDepartments: '',
        packageLpa: '',
        deadline: ''
      });
    } catch(err) {
      setMessage(err.response?.data?.message || 'Could not publish job');
    } finally {
      setBusy(false);
    }
  };

  return <>
    <div className="postjob-hero">
      <div className="postjob-hero-content">
        <span className="postjob-eyebrow">
          <Sparkles size={14}/> RECRUITER STUDIO
        </span>

        <h1>Find your next <span>great hire.</span></h1>

        <p>
          Create an opportunity that attracts ambitious talent.
          Share the details and let the right candidates find you.
        </p>

        <div className="postjob-hero-points">
          <span><BriefcaseBusiness size={15}/> Create an opening</span>
          <span><Building2 size={15}/> Connect with talent</span>
        </div>
      </div>

      <div className="postjob-hero-visual">
        <div className="postjob-visual-glow"></div>

        <div className="postjob-visual-card">
          <div className="postjob-visual-icon">
            <BriefcaseBusiness size={32}/>
          </div>
          <span>YOUR NEXT HIRE</span>
          <strong>Starts here.</strong>
          <div className="postjob-visual-line"></div>
          <div className="postjob-visual-dots">
            <i></i><i></i><i></i>
          </div>
        </div>

        <Sparkles className="postjob-sparkle one" size={22}/>
        <Sparkles className="postjob-sparkle two" size={16}/>
      </div>
    </div>

    <div className="postjob-heading">
      <div>
        <span className="postjob-section-kicker">NEW OPPORTUNITY</span>
        <h2>Create a job opening</h2>
        <p>Complete the details below to publish your listing.</p>
      </div>

      <div className="postjob-required-note">
        <span>*</span> Required fields
      </div>
    </div>

    <form className="postjob-form" onSubmit={submit}>
      <section className="postjob-section">
        <div className="postjob-section-title">
          <div className="postjob-section-icon">
            <BriefcaseBusiness size={19}/>
          </div>
          <div>
            <h3>Role information</h3>
            <p>Start with the basic details of the opportunity.</p>
          </div>
          <span className="postjob-step">01</span>
        </div>

        <div className="postjob-fields">
          <label className="postjob-field">
            <span>Job title <b>*</b></span>
            <input name="title" value={form.title} onChange={change} placeholder="e.g. Graduate Software Engineer" required/>
          </label>

          <label className="postjob-field">
            <span>Company name <b>*</b></span>
            <input name="company" value={form.company} onChange={change} placeholder="e.g. Google" required/>
          </label>

          <label className="postjob-field">
            <span>Work location</span>
            <div className="postjob-input-icon">
              <MapPin size={17}/>
              <input name="location" value={form.location} onChange={change} placeholder="e.g. Bengaluru / Remote"/>
            </div>
          </label>

          <label className="postjob-field">
            <span>Employment type</span>
            <select name="type" value={form.type} onChange={change}>
              <option>Full-time</option>
              <option>Internship</option>
              <option>Part-time</option>
            </select>
          </label>
        </div>
      </section>

      <section className="postjob-section">
        <div className="postjob-section-title">
          <div className="postjob-section-icon">
            <Building2 size={19}/>
          </div>
          <div>
            <h3>Compensation & eligibility</h3>
            <p>Help candidates understand the offer and requirements.</p>
          </div>
          <span className="postjob-step">02</span>
        </div>

        <div className="postjob-fields">
          <label className="postjob-field">
            <span>Annual package (LPA)</span>
            <input type="number" min="0" step="0.1" name="packageLpa" value={form.packageLpa} onChange={change} placeholder="e.g. 6"/>
            <small>Enter the annual salary package in lakhs.</small>
          </label>

          <label className="postjob-field">
            <span>Minimum CGPA</span>
            <input type="number" min="0" max="10" step="0.1" name="minCgpa" value={form.minCgpa} onChange={change} placeholder="e.g. 6.5"/>
            <small>Enter a value between 0 and 10.</small>
          </label>

          <label className="postjob-field postjob-field-full">
            <span>Eligible departments</span>
            <input name="eligibleDepartments" value={form.eligibleDepartments} onChange={change} placeholder="e.g. CSE, IT, ECE"/>
            <small>Separate multiple departments with commas.</small>
          </label>
        </div>
      </section>

      <section className="postjob-section">
        <div className="postjob-section-title">
          <div className="postjob-section-icon">
            <Sparkles size={19}/>
          </div>
          <div>
            <h3>Skills & application timeline</h3>
            <p>Tell candidates what skills you are looking for.</p>
          </div>
          <span className="postjob-step">03</span>
        </div>

        <div className="postjob-fields">
          <label className="postjob-field postjob-field-full">
            <span>Required skills</span>
            <input name="skills" value={form.skills} onChange={change} placeholder="e.g. React, JavaScript, Node.js, SQL"/>
            <small>Separate skills with commas.</small>
          </label>

          <label className="postjob-field">
            <span>Application deadline</span>
            <div className="postjob-input-icon">
              <CalendarDays size={17}/>
              <input type="date" name="deadline" value={form.deadline} onChange={change}/>
            </div>
          </label>
        </div>
      </section>

      <section className="postjob-section">
        <div className="postjob-section-title">
          <div className="postjob-section-icon">
            <ArrowUpRight size={19}/>
          </div>
          <div>
            <h3>About the role</h3>
            <p>Give candidates a clear picture of the job.</p>
          </div>
          <span className="postjob-step">04</span>
        </div>

        <label className="postjob-field postjob-description-field">
          <span>Job description <b>*</b></span>
          <textarea name="description" value={form.description} onChange={change} rows="6" placeholder="Describe the responsibilities, day-to-day work, expectations and what makes this opportunity exciting..." required/>
          <small>Write a clear description to help candidates understand the role.</small>
        </label>
      </section>

      {message && <div className="postjob-message">{message}</div>}

      <div className="postjob-submit-area">
        <div>
          <strong>Ready to meet your next hire?</strong>
          <p>Review your details and publish this opportunity.</p>
        </div>

        <button className="postjob-submit-button" disabled={busy}>
          {busy ? 'Publishing opening...' : 'Publish job opening'}
          <ArrowUpRight size={18}/>
        </button>
      </div>
    </form>
  </>;
}

export function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [apps, setApps] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [scoreFilter, setScoreFilter] = useState('All');
  const [cgpaFilter, setCgpaFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const load = () => api.get('/jobs/mine')
    .then(r => setJobs(r.data.jobs || []))
    .catch(() => setMessage('Unable to load job openings'));

  useEffect(() => {
    load();
  }, []);

  const view = async j => {
    setSelected(j);
    setApps([]);
    setLoading(true);
    setMessage('');

    setScoreFilter('All');
    setCgpaFilter('All');
    setDepartmentFilter('All');
    setStatusFilter('All');

    try {
      const r = await api.get(`/jobs/${j._id}/applicants`);
      setApps(r.data.applications || []);
    } catch(e) {
      setMessage(e.response?.data?.message || 'Unable to load applicants');
    } finally {
      setLoading(false);
    }
  };

  const update = async (id, status) => {
    try {
      await api.patch(`/applications/${id}/status`, {status});
      if (selected) view(selected);
    } catch(e) {
      setMessage(e.response?.data?.message || 'Unable to update status');
    }
  };

  const close = async id => {
    if (!window.confirm('Are you sure you want to close this job opening?')) return;

    try {
      await api.delete(`/jobs/${id}`);
      setMessage('Job opening closed successfully.');
      await load();
      setSelected(null);
    } catch(e) {
      setMessage(e.response?.data?.message || 'Unable to close job');
    }
  };

  const departments = [...new Set(
    apps.map(a => a.student?.department).filter(Boolean)
  )];

  const filteredApps = apps.filter(a => {
    const score = Number(a.matchScore ?? 0);
    const cgpa = Number(a.student?.cgpa ?? 0);

    const scoreMatch =
      scoreFilter === 'All' ||
      (scoreFilter === '80+' && score >= 80) ||
      (scoreFilter === '60-79' && score >= 60 && score < 80) ||
      (scoreFilter === 'Below 60' && score < 60);

    const cgpaMatch =
      cgpaFilter === 'All' ||
      (cgpaFilter === '8+' && cgpa >= 8) ||
      (cgpaFilter === '7+' && cgpa >= 7) ||
      (cgpaFilter === '6+' && cgpa >= 6);

    const departmentMatch =
      departmentFilter === 'All' ||
      a.student?.department === departmentFilter;

    const statusMatch =
      statusFilter === 'All' ||
      a.status === statusFilter;

    return scoreMatch && cgpaMatch && departmentMatch && statusMatch;
  });

  const resetFilters = () => {
    setScoreFilter('All');
    setCgpaFilter('All');
    setDepartmentFilter('All');
    setStatusFilter('All');
  };

  const activeJobs = jobs.filter(j => j.active).length;
  const closedJobs = jobs.filter(j => !j.active).length;

  return <>
    <div className="myjobs-hero">
      <div className="myjobs-hero-content">
        <span className="myjobs-eyebrow">
          <Sparkles size={14}/> RECRUITER WORKSPACE
        </span>

        <h1>Manage your <span>talent pipeline.</span></h1>

        <p>
          Keep track of your job openings, review applications
          and discover the people who can move your company forward.
        </p>

        <div className="myjobs-hero-points">
          <span><BriefcaseBusiness size={15}/> Manage openings</span>
          <span><Building2 size={15}/> Review candidates</span>
        </div>
      </div>

      <div className="myjobs-hero-visual">
        <div className="myjobs-visual-circle">
          <BriefcaseBusiness size={54}/>
        </div>
        <Sparkles className="myjobs-sparkle one" size={22}/>
        <Sparkles className="myjobs-sparkle two" size={16}/>
      </div>
    </div>

    {message && <div className="notice-box myjobs-notice">{message}</div>}

    <div className="myjobs-stats">
      <div className="myjobs-stat-card">
        <div className="myjobs-stat-icon purple">
          <BriefcaseBusiness size={20}/>
        </div>
        <div>
          <span>TOTAL OPENINGS</span>
          <strong>{jobs.length}</strong>
          <small>All your job listings</small>
        </div>
      </div>

      <div className="myjobs-stat-card">
        <div className="myjobs-stat-icon green">
          <Sparkles size={20}/>
        </div>
        <div>
          <span>ACTIVE JOBS</span>
          <strong>{activeJobs}</strong>
          <small>Currently accepting applications</small>
        </div>
      </div>

      <div className="myjobs-stat-card">
        <div className="myjobs-stat-icon orange">
          <Building2 size={20}/>
        </div>
        <div>
          <span>CLOSED JOBS</span>
          <strong>{closedJobs}</strong>
          <small>No longer accepting applications</small>
        </div>
      </div>
    </div>

    <div className="myjobs-section-heading">
      <div>
        <span className="myjobs-kicker">YOUR RECRUITMENT ACTIVITY</span>
        <h2>Published job openings</h2>
        <p>Select a job to review its applicants and manage candidates.</p>
      </div>

      <span className="myjobs-count">
        {jobs.length} {jobs.length === 1 ? 'listing' : 'listings'}
      </span>
    </div>

    {jobs.length ? (
      <div className="myjobs-list">
        {jobs.map(j => (
          <article className="myjobs-card" key={j._id}>
            <div className="myjobs-card-main">
              <div className="myjobs-company-icon">
                <BriefcaseBusiness size={23}/>
              </div>

              <div className="myjobs-card-info">
                <div className="myjobs-card-title-row">
                  <h3>{j.title}</h3>
                  <span className={`myjobs-status ${j.active ? 'active' : 'closed'}`}>
                    <i></i>{j.active ? 'Active' : 'Closed'}
                  </span>
                </div>

                <p className="myjobs-company-name">
                  <Building2 size={14}/> {j.company}
                </p>

                <div className="myjobs-meta">
                  <span><MapPin size={14}/>{j.location || 'Location not specified'}</span>
                  <span><BriefcaseBusiness size={14}/>{j.type || 'Job'}</span>
                  <span><Sparkles size={14}/>{j.packageLpa ? `₹${j.packageLpa} LPA` : 'Package not disclosed'}</span>
                </div>
              </div>
            </div>

            <div className="myjobs-card-actions">
              <button className="myjobs-applicants-button" onClick={() => view(j)}>
                View applicants <ArrowUpRight size={17}/>
              </button>

              {j.active && (
                <button className="myjobs-close-button" onClick={() => close(j._id)}>
                  Close opening
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    ) : (
      <div className="myjobs-empty">
        <Empty
          title="No openings published yet"
          text="Once you publish a job, it will appear here for you to manage."
        />
      </div>
    )}

    {selected && (
      <section className="myjobs-applicants-panel">
        <div className="myjobs-applicants-header">
          <div>
            <span className="myjobs-kicker">CANDIDATE MANAGEMENT</span>
            <h2>{selected.title}</h2>
            <p>{selected.company} · Review and manage applicants for this role.</p>
          </div>

          <button className="myjobs-panel-close" onClick={() => setSelected(null)}>
            Close panel
          </button>
        </div>

        <div className="myjobs-applicant-summary">
          <div>
            <span>TOTAL APPLICANTS</span>
            <strong>{apps.length}</strong>
          </div>
          <div>
            <span>SHOWING RESULTS</span>
            <strong>{filteredApps.length}</strong>
          </div>
          <div>
            <span>SHORTLISTED</span>
            <strong>{apps.filter(a => a.status === 'Shortlisted').length}</strong>
          </div>
          <div>
            <span>SELECTED</span>
            <strong>{apps.filter(a => a.status === 'Selected').length}</strong>
          </div>
        </div>

        {message && <div className="notice-box">{message}</div>}

        {loading ? (
          <div className="myjobs-loading">
            <div className="pro-loader"></div>
            <p>Loading candidate applications...</p>
          </div>
        ) : apps.length ? <>
          <div className="myjobs-filters">
            <div className="myjobs-filter-heading">
              <div>
                <h3>Find the right candidate</h3>
                <p>Use the filters to narrow down your applicant list.</p>
              </div>

              <button onClick={resetFilters}>Reset filters</button>
            </div>

            <div className="myjobs-filter-grid">
              <label>
                <span>Match score</span>
                <select value={scoreFilter} onChange={e => setScoreFilter(e.target.value)}>
                  <option value="All">All scores</option>
                  <option value="80+">80 and above</option>
                  <option value="60-79">60–79</option>
                  <option value="Below 60">Below 60</option>
                </select>
              </label>

              <label>
                <span>Minimum CGPA</span>
                <select value={cgpaFilter} onChange={e => setCgpaFilter(e.target.value)}>
                  <option value="All">All CGPA</option>
                  <option value="8+">8.0 and above</option>
                  <option value="7+">7.0 and above</option>
                  <option value="6+">6.0 and above</option>
                </select>
              </label>

              <label>
                <span>Department</span>
                <select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)}>
                  <option value="All">All departments</option>
                  {departments.map(dept => (
                    <option value={dept} key={dept}>{dept}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>Application status</span>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                  <option value="All">All statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Selected">Selected</option>
                </select>
              </label>
            </div>
          </div>

          {filteredApps.length ? (
            <div className="candidate-grid">
              {filteredApps.map((a, index) => {
                const score = Number(a.matchScore ?? 0);

                const breakdown = a.matchBreakdown || {
                  skills: 0,
                  cgpa: 0,
                  profileCompleteness: 0,
                  department: 0
                };

                const scoreItems = [
                  {label: 'Skills match', value: breakdown.skills, max: 50},
                  {label: 'CGPA', value: breakdown.cgpa, max: 25},
                  {label: 'Profile completeness', value: breakdown.profileCompleteness, max: 15},
                  {label: 'Department eligibility', value: breakdown.department, max: 10}
                ];

                return (
                  <article className="candidate-card" key={a._id}>
                    <div className="candidate-card-header">
                      <div className="candidate-identity">
                        <div className="candidate-avatar">
                          {(a.student?.name || 'U').charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <span className="candidate-rank">CANDIDATE #{index + 1}</span>
                          <h3>{a.student?.name || 'Unnamed candidate'}</h3>
                          <p>{a.student?.email || 'Email not available'}</p>
                          <p>{a.student?.phone || 'Phone not available'}</p>
                        </div>
                      </div>

                      <Status value={a.status}/>
                    </div>

                    <div className="match-score-section">
                      <div className="match-score-top">
                        <div>
                          <span className="detail-label">OVERALL JOB MATCH</span>
                          <p>Based on profile and job requirements</p>
                        </div>
                        <strong className="match-score">{score}<small>/100</small></strong>
                      </div>

                      <div className="match-progress">
                        <div style={{width: `${Math.min(100, Math.max(0, score))}%`}}/>
                      </div>
                    </div>

                    <div className="score-breakdown">
                      <div className="score-breakdown-heading">
                        <strong>Match score breakdown</strong>
                        <span>Points earned</span>
                      </div>

                      {scoreItems.map(item => (
                        <div className="score-breakdown-item" key={item.label}>
                          <div className="score-breakdown-label">
                            <span>{item.label}</span>
                            <strong>{item.value}/{item.max}</strong>
                          </div>

                          <div className="score-breakdown-track">
                            <div style={{
                              width: `${Math.min(100, Math.max(0, item.value / item.max * 100))}%`
                            }}/>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="candidate-academics">
                      <div>
                        <span className="detail-label">DEPARTMENT</span>
                        <strong>{a.student?.department || '—'}</strong>
                      </div>
                      <div>
                        <span className="detail-label">GRADUATION</span>
                        <strong>{a.student?.graduationYear || '—'}</strong>
                      </div>
                      <div>
                        <span className="detail-label">CGPA</span>
                        <strong>{a.student?.cgpa ?? '—'} / 10</strong>
                      </div>
                    </div>

                    <div className="candidate-skills">
                      <span className="detail-label">TECHNICAL SKILLS</span>

                      <div className="candidate-skill-list">
                        {(a.student?.skills || []).length ?
                          a.student.skills.map(s => (
                            <span className="candidate-skill" key={s}>{s}</span>
                          )) :
                          <span className="no-data">No skills added</span>
                        }
                      </div>
                    </div>

                    <div className="candidate-card-footer">
                      {a.student?.resumeUrl ? (
                        <a
                          className="resume-link"
                          href={a.student.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Resume ↗
                        </a>
                      ) : (
                        <span className="no-data">Resume not uploaded</span>
                      )}

                      <select
                        value={a.status}
                        onChange={e => update(a._id, e.target.value)}
                      >
                        <option>Applied</option>
                        <option>Under Review</option>
                        <option>Shortlisted</option>
                        <option>Rejected</option>
                        <option>Selected</option>
                      </select>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <Empty
              title="No matching applicants"
              text="Try changing or resetting your filters."
            />
          )}
        </> : (
          <Empty
            title="No applicants yet"
            text="Applications for this job will appear here."
          />
        )}
      </section>
    )}
  </>;
}
