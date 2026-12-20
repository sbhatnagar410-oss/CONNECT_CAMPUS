import { useState, useEffect } from 'react';
import {
  Users as UsersIcon,
  Search,
  ShieldCheck,
  GraduationCap,
  Building2,
  CalendarDays,
  UserCog,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3
} from 'lucide-react';

import api from '../api';
import { PageHeading, Empty, Status } from '../components/Shared';

export function Users() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState('');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);

    api.get('/admin/users')
      .then(r => setUsers(r.data.users || []))
      .catch(() => setMsg('Unable to load users.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const change = async (id, role) => {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      setMsg('User role updated successfully.');
      load();
    } catch (e) {
      setMsg(e.response?.data?.message || 'Could not update role.');
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === 'all' || u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const students = users.filter(u => u.role === 'student').length;
  const recruiters = users.filter(u => u.role === 'recruiter').length;
  const admins = users.filter(u => u.role === 'admin').length;

  return (
    <div className="admin-users-page">

      <PageHeading
        eyebrow="ADMINISTRATION"
        title="User management"
        description="Manage accounts, monitor user roles and control access across CampusConnect."
      />

      <div className="admin-users-welcome">
        <div>
          <span>USER DIRECTORY</span>
          <h2>Manage your community</h2>
          <p>View registered members and manage their platform permissions.</p>
        </div>

        <div className="admin-users-icon">
          <UserCog size={28} />
        </div>
      </div>

      <div className="admin-users-stats">

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon purple">
            <UsersIcon size={21} />
          </div>
          <div>
            <span>Total users</span>
            <h3>{users.length}</h3>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon blue">
            <GraduationCap size={21} />
          </div>
          <div>
            <span>Students</span>
            <h3>{students}</h3>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon orange">
            <Building2 size={21} />
          </div>
          <div>
            <span>Recruiters</span>
            <h3>{recruiters}</h3>
          </div>
        </div>

        <div className="admin-user-stat">
          <div className="admin-user-stat-icon green">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Administrators</span>
            <h3>{admins}</h3>
          </div>
        </div>

      </div>

      {msg && (
        <div className="notice-box">
          {msg}
        </div>
      )}

      <section className="admin-users-panel">

        <div className="admin-users-panel-heading">
          <div>
            <span>ALL MEMBERS</span>
            <h3>Registered accounts</h3>
            <p>{filteredUsers.length} accounts found</p>
          </div>
        </div>

        <div className="admin-users-toolbar">

          <div className="admin-users-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
          >
            <option value="all">All roles</option>
            <option value="student">Students</option>
            <option value="recruiter">Recruiters</option>
            <option value="admin">Admins</option>
          </select>

        </div>

        {loading ? (
          <div className="admin-users-loading">
            Loading users...
          </div>
        ) : filteredUsers.length ? (

          <div className="admin-users-table-wrap">
            <table className="admin-users-table">

              <thead>
                <tr>
                  <th>USER</th>
                  <th>CONTACT</th>
                  <th>ROLE</th>
                  <th>JOINED</th>
                  <th>MANAGE ACCESS</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u._id}>

                    <td>
                      <div className="admin-user-person">
                        <div className="admin-user-avatar">
                          {u.name?.[0]?.toUpperCase() || 'U'}
                        </div>

                        <div>
                          <b>{u.name}</b>
                          <small>CampusConnect member</small>
                        </div>
                      </div>
                    </td>

                    <td>{u.email}</td>

                    <td>
                      <span className={`admin-user-role ${u.role}`}>
                        {u.role}
                      </span>
                    </td>

                    <td>
                      <span className="admin-user-date">
                        <CalendarDays size={14} />
                        {new Date(u.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td>
                      <select
                        className="admin-user-role-select"
                        value={u.role}
                        onChange={e => change(u._id, e.target.value)}
                      >
                        <option value="student">Student</option>
                        <option value="recruiter">Recruiter</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        ) : (
          <Empty title="No users found" />
        )}

      </section>

    </div>
  );
}


export function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/jobs')
      .then(r => setJobs(r.data.jobs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const activeJobs = jobs.filter(j => j.active);
  const closedJobs = jobs.filter(j => !j.active);

  const filteredJobs = jobs.filter(j => {
    const matchesSearch =
      `${j.title} ${j.company} ${j.createdBy?.name || ''}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Active' && j.active) ||
      (filter === 'Closed' && !j.active);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="admin-alljobs-page">

      <div className="admin-alljobs-welcome">
        <div>
          <span>ADMINISTRATION</span>
          <h2>Placement openings</h2>
          <p>Monitor and manage all opportunities published on CampusConnect.</p>
        </div>

        <div className="admin-alljobs-icon">
          <BriefcaseBusiness size={28} />
        </div>
      </div>

      <div className="admin-alljobs-stats">

        <div className="admin-alljobs-stat">
          <div className="admin-alljobs-stat-icon purple">
            <BriefcaseBusiness size={21} />
          </div>
          <div>
            <span>Total openings</span>
            <h3>{jobs.length}</h3>
          </div>
        </div>

        <div className="admin-alljobs-stat">
          <div className="admin-alljobs-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Active openings</span>
            <h3>{activeJobs.length}</h3>
          </div>
        </div>

        <div className="admin-alljobs-stat">
          <div className="admin-alljobs-stat-icon orange">
            <Clock3 size={21} />
          </div>
          <div>
            <span>Closed openings</span>
            <h3>{closedJobs.length}</h3>
          </div>
        </div>

      </div>

      <div className="admin-alljobs-panel">

        <div className="admin-alljobs-heading">
          <div>
            <span>OPPORTUNITY DIRECTORY</span>
            <h3>All job openings</h3>
            <p>View every opportunity registered on the platform.</p>
          </div>

          <div className="admin-alljobs-count">
            {filteredJobs.length} openings
          </div>
        </div>

        <div className="admin-alljobs-toolbar">

          <div className="admin-alljobs-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search jobs, companies or recruiters..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All openings</option>
            <option value="Active">Active only</option>
            <option value="Closed">Closed only</option>
          </select>

        </div>

        {loading ? (
          <div className="admin-alljobs-loading">
            Loading job openings...
          </div>
        ) : filteredJobs.length ? (

          <div className="admin-alljobs-grid">

            {filteredJobs.map(j => (
              <div className="admin-alljobs-card" key={j._id}>

                <div className="admin-alljobs-card-top">
                  <div className="admin-alljobs-company-icon">
                    <Building2 size={22} />
                  </div>

                  <span className={`admin-alljobs-status ${j.active ? 'active' : 'closed'}`}>
                    {j.active ? 'Active' : 'Closed'}
                  </span>
                </div>

                <h4>{j.title}</h4>
                <p className="admin-alljobs-company">{j.company}</p>

                <div className="admin-alljobs-details">

                  <div>
                    <UserCog size={15} />
                    <span>{j.createdBy?.name || 'Unknown recruiter'}</span>
                  </div>

                  <div>
                    <BriefcaseBusiness size={15} />
                    <span>{j.type || 'Not specified'}</span>
                  </div>

                </div>

              </div>
            ))}

          </div>

        ) : (
          <div className="admin-alljobs-empty">
            <BriefcaseBusiness size={35} />
            <h3>No job openings found</h3>
            <p>Try changing your search or filter.</p>
          </div>
        )}

      </div>

    </div>
  );
}
