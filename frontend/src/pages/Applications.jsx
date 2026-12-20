
import { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  CalendarDays,
  Building2,
  Search,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  Sparkles,
  MapPin
} from 'lucide-react';
import api from '../api';
import { Empty, Status } from '../components/Shared';

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/mine')
      .then(r => setApps(r.data.applications || []))
      .catch(() => setApps([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: 'Total Applications',
      value: apps.length,
      icon: FileText,
      color: 'purple'
    },
    {
      label: 'Under Review',
      value: apps.filter(a => a.status === 'Under Review').length,
      icon: Clock3,
      color: 'blue'
    },
    {
      label: 'Shortlisted',
      value: apps.filter(a => a.status === 'Shortlisted').length,
      icon: CheckCircle2,
      color: 'green'
    },
    {
      label: 'Selected',
      value: apps.filter(a => a.status === 'Selected').length,
      icon: Sparkles,
      color: 'orange'
    }
  ];

  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const title = app.job?.title || '';
      const company = app.job?.company || '';
      const matchesSearch = `${title} ${company}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === 'All' || app.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [apps, search, filter]);

  const filters = [
    'All',
    'Applied',
    'Under Review',
    'Shortlisted',
    'Selected',
    'Rejected'
  ];

  return (
    <div className="apps-page">

      <section className="apps-hero">
        <div className="apps-hero-content">
          <div className="apps-eyebrow">
            <Sparkles size={14} />
            STUDENT WORKSPACE
          </div>

          <h1>Your career journey, <span>in progress.</span></h1>

          <p>
            Keep track of every opportunity you've applied for.
            Your next career milestone could be just around the corner.
          </p>

          <div className="apps-hero-points">
            <span><CheckCircle2 size={15} /> Track applications</span>
            <span><Clock3 size={15} /> Monitor progress</span>
          </div>
        </div>

        <div className="apps-hero-visual">
          <div className="apps-visual-glow"></div>
          <div className="apps-visual-card">
            <div className="apps-visual-icon">
              <BriefcaseBusiness size={30} />
            </div>
            <span className="apps-visual-small">YOUR CAREER JOURNEY</span>
            <strong>One step closer.</strong>
            <div className="apps-visual-line">
              <span></span>
            </div>
            <div className="apps-visual-footer">
              <span>Keep moving forward</span>
              <Sparkles size={17} />
            </div>
          </div>
        </div>
      </section>

      <div className="apps-section-heading">
        <div>
          <span className="apps-kicker">OVERVIEW</span>
          <h2>Your applications</h2>
          <p>A quick look at your placement activity.</p>
        </div>
      </div>

      <section className="apps-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="apps-stat-card" key={stat.label}>
              <div className={`apps-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <span>{stat.label}</span>
                <strong>{loading ? '—' : stat.value}</strong>
              </div>
              <div className="apps-stat-number">
                0{index + 1}
              </div>
            </div>
          );
        })}
      </section>

      <section className="apps-main-panel">
        <div className="apps-panel-heading">
          <div>
            <span className="apps-kicker">APPLICATION MANAGER</span>
            <h2>All applications</h2>
            <p>Review and track the opportunities you've pursued.</p>
          </div>

          <div className="apps-total">
            <FileText size={16} />
            {apps.length} Total
          </div>
        </div>

        <div className="apps-toolbar">
          <div className="apps-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search job title or company..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="apps-filter-count">
            Showing <b>{filteredApps.length}</b> of {apps.length}
          </div>
        </div>

        <div className="apps-filters">
          {filters.map(item => (
            <button
              key={item}
              className={filter === item ? 'active' : ''}
              onClick={() => setFilter(item)}
            >
              {item}
              {item === 'All' && <span>{apps.length}</span>}
            </button>
          ))}
        </div>

        <div className="apps-list">
          {loading ? (
            <div className="apps-loading">
              <div className="apps-spinner"></div>
              Loading your applications...
            </div>
          ) : filteredApps.length > 0 ? (
            filteredApps.map(app => (
              <article className="apps-card" key={app._id}>
                <div className="apps-company-avatar">
                  <Building2 size={25} />
                </div>

                <div className="apps-card-info">
                  <div className="apps-card-top">
                    <h3>{app.job?.title || 'Position unavailable'}</h3>
                    <Status value={app.status} />
                  </div>

                  <div className="apps-company-name">
                    {app.job?.company || 'Company'}
                  </div>

                  <div className="apps-card-meta">
                    {app.job?.location && (
                      <span>
                        <MapPin size={14} />
                        {app.job.location}
                      </span>
                    )}

                    <span>
                      <CalendarDays size={14} />
                      Applied {new Date(app.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <div className="apps-card-end">
                  <div className="apps-applied-label">APPLICATION STATUS</div>
                  <div className="apps-status-text">
                    {app.status || 'Applied'}
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))
          ) : (
            <div className="apps-empty">
              {apps.length === 0 ? (
                <Empty
                  title="No applications yet"
                  text="When you apply to a job, it will appear here."
                />
              ) : (
                <Empty
                  title="No matching applications"
                  text="Try changing your search or selecting another status."
                />
              )}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
