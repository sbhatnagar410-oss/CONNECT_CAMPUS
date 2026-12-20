
import { NavLink, Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  FileText,
  Building2,
  LogOut,
  Bell,
  Menu,
  X,
  UserRound,
  Sun,
  Moon,
  CheckCheck,
  Clock,
  BellRing,
  Mail,
  Phone
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../api';

function Footer({ role }) {
  const workspaceLinks = role === 'admin'
    ? [
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'User Management', to: '/users' },
        { label: 'All Jobs', to: '/jobs-admin' }
      ]
    : role === 'recruiter'
    ? [
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Post a Job', to: '/post-job' },
        { label: 'My Openings', to: '/my-jobs' }
      ]
    : [
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Find Jobs', to: '/jobs' },
        { label: 'My Applications', to: '/applications' },
        { label: 'My Profile', to: '/profile' }
      ];

  return (
    <footer className="campus-footer">
      <div className="campus-footer-main">

        <div className="campus-footer-brand">
          <Link to="/dashboard" className="campus-footer-logo">
            <GraduationCap size={26} />
            <span>CampusConnect</span>
          </Link>

          <p>
            Connecting students with opportunities and helping recruiters
            discover tomorrow's talent.
          </p>
        </div>

        <div className="campus-footer-column">
          <h4>Workspace</h4>

          {workspaceLinks.map(link => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="campus-footer-column">
          <h4>Contact Developer</h4>

          <p className="campus-footer-developer">
            Shivansh Bhatnagar
          </p>

          <a href="mailto:sbhatnagar440@gmail.com">
            <Mail size={15} />
            sbhatnagar440@gmail.com
          </a>

          <a href="tel:7982205469">
            <Phone size={15} />
            7982205469
          </a>
        </div>

      </div>

      <div className="campus-footer-bottom">
        <span>
          © {new Date().getFullYear()} CampusConnect. All rights reserved.
        </span>

        <span>
          Designed & Developed by Shivansh Bhatnagar
        </span>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('campusconnect-theme') === 'dark'
  );

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);

  const notificationRef = useRef(null);

  // Theme management
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );

    localStorage.setItem(
      'campusconnect-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  // Fetch notifications
  const fetchNotifications = useCallback(async () => {
    try {
      setNotificationLoading(true);

      const response = await api.get('/notifications');

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unreadCount || 0);
    } catch (error) {
      console.error('Unable to load notifications:', error);
    } finally {
      setNotificationLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(fetchNotifications, 10000);

    return () => clearInterval(interval);
  }, [fetchNotifications]);

  // Close notifications when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false);
    setNotificationOpen(false);
  }, [location.pathname]);

  // Mark one notification as read
  async function markAsRead(id) {
    try {
      await api.patch(`/notifications/${id}/read`);
      await fetchNotifications();
    } catch (error) {
      console.error('Unable to mark notification as read:', error);
    }
  }

  // Mark all notifications as read
  async function markAllAsRead() {
    try {
      await api.patch('/notifications/read-all');
      await fetchNotifications();
    } catch (error) {
      console.error('Unable to mark all notifications as read:', error);
    }
  }

  // Notification click
  async function handleNotificationClick(notification) {
    if (!notification.read) {
      await markAsRead(notification._id);
    }

    setNotificationOpen(false);
    navigate(notification.link || '/dashboard');
  }

  // Logout
  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  // Admin navigation
  const adminLinks = [
    {
      label: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      label: 'User Management',
      path: '/users',
      icon: Users
    },
    {
      label: 'All Jobs',
      path: '/jobs-admin',
      icon: BriefcaseBusiness
    }
  ];

  // Recruiter navigation
  const recruiterLinks = [
    {
      label: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      label: 'Post a Job',
      path: '/post-job',
      icon: FileText
    },
    {
      label: 'My Openings',
      path: '/my-jobs',
      icon: BriefcaseBusiness
    }
  ];

  // Student navigation
  const studentLinks = [
    {
      label: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      label: 'Find Jobs',
      path: '/jobs',
      icon: BriefcaseBusiness
    },
    {
      label: 'My Applications',
      path: '/applications',
      icon: FileText
    },
    {
      label: 'My Profile',
      path: '/profile',
      icon: UserRound
    }
  ];

  const navLinks = user?.role === 'admin'
    ? adminLinks
    : user?.role === 'recruiter'
    ? recruiterLinks
    : studentLinks;

  const roleLabel = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : 'Student';

  return (
    <div className="app-shell">

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>

          <div className="brand-text">
            <h2>CampusConnect</h2>
            <span>Career Portal</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>

          <div className="sidebar-user-info">
            <strong>{user?.name || 'User'}</strong>
            <span>{roleLabel}</span>
          </div>
        </div>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="sidebar-nav">
          {navLinks.map(item => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-help">
            <div className="sidebar-help-icon">
              <Building2 size={20} />
            </div>

            <strong>CampusConnect</strong>

            <p>
              Your career journey starts here.
            </p>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>

        </div>
      </aside>

      {/* Main content */}
      <main className="main-area">

        {/* Topbar */}
        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div className="topbar-welcome">
              <span>Welcome back,</span>
              <strong>{user?.name || 'User'}</strong>
            </div>

          </div>

          <div className="topbar-actions">

            {/* Corrected theme toggle */}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(prev => !prev)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}

              <span className="theme-toggle-label">
                {darkMode ? 'Light mode' : 'Dark mode'}
              </span>
            </button>

            {/* Notifications */}
            <div
              className="notification-wrapper"
              ref={notificationRef}
            >

              <button
                className="notification-bell"
                onClick={() => {
                  setNotificationOpen(prev => !prev);
                  fetchNotifications();
                }}
                title="Notifications"
              >
                <Bell size={20} />

                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>

              {notificationOpen && (
                <div className="notification-dropdown">

                  <div className="notification-header">
                    <div>
                      <h3>Notifications</h3>
                      <span>
                        {unreadCount} unread notifications
                      </span>
                    </div>

                    <button
                      className="notification-mark-all"
                      onClick={markAllAsRead}
                      disabled={unreadCount === 0}
                    >
                      <CheckCheck size={15} />
                      Mark all read
                    </button>
                  </div>

                  <div className="notification-list">

                    {notificationLoading && notifications.length === 0 ? (
                      <div className="notification-empty">
                        Loading notifications...
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="notification-empty">
                        <BellRing size={28} />
                        <strong>You're all caught up!</strong>
                        <span>No notifications yet.</span>
                      </div>
                    ) : (
                      notifications.map(notification => (
                        <button
                          key={notification._id}
                          className={`notification-item ${
                            !notification.read ? 'unread' : ''
                          }`}
                          onClick={() =>
                            handleNotificationClick(notification)
                          }
                        >
                          <div className="notification-item-icon">
                            <BellRing size={17} />
                          </div>

                          <div className="notification-item-content">
                            <p>{notification.message}</p>

                            <span>
                              <Clock size={12} />
                              {new Date(
                                notification.createdAt
                              ).toLocaleString()}
                            </span>
                          </div>

                          {!notification.read && (
                            <span className="notification-unread-dot" />
                          )}
                        </button>
                      ))
                    )}

                  </div>
                </div>
              )}
            </div>

            {/* User profile */}
            <div className="topbar-user">

              <div className="topbar-avatar">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div className="topbar-user-info">
                <strong>{user?.name || 'User'}</strong>
                <span>{roleLabel}</span>
              </div>

            </div>

          </div>
        </header>

        {/* Page content */}
        <div className="page-wrap">
          <Outlet />
          <Footer role={user?.role} />
        </div>

      </main>
    </div>
  );
}
