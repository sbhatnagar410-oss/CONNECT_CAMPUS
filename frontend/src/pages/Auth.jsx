
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  ArrowRight,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  TrendingUp,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode = 'login' }) {
  const register = mode === 'register';

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async e => {
    e.preventDefault();
    setError('');
    setBusy(true);

    try {
      await login(form, register ? '/auth/register' : '/auth/login');
      nav('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to continue. Check your connection.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="lux-auth-page">

      <section className="lux-auth-showcase">
        <div className="lux-auth-grain"></div>
        <div className="lux-auth-orbit lux-auth-orbit-one"></div>
        <div className="lux-auth-orbit lux-auth-orbit-two"></div>

        <Link to="/login" className="lux-auth-brand">
          <span className="lux-auth-brand-mark">
            <GraduationCap size={25} strokeWidth={1.8} />
          </span>
          <span>Campus<span>Connect.</span></span>
        </Link>

        <div className="lux-auth-showcase-content">
          <div className="lux-auth-overline">
            <span></span>
            THE FUTURE OF CAMPUS PLACEMENTS
          </div>

          <h1>
            Ambition deserves
            <br />
            <em>opportunity.</em>
          </h1>

          <p className="lux-auth-description">
            A more thoughtful way to connect talent with opportunity.
            Discover your next step, meet the right people, and build
            a career that moves you forward.
          </p>

          <div className="lux-auth-visual-card">
            <div className="lux-auth-card-top">
              <div className="lux-auth-card-symbol">
                <BriefcaseBusiness size={19} />
              </div>
              <span className="lux-auth-card-tag">YOUR NEXT CHAPTER</span>
              <Sparkles size={17} className="lux-auth-card-sparkle" />
            </div>

            <div className="lux-auth-card-title">
              Make your potential
              <br />
              <span>your greatest advantage.</span>
            </div>

            <div className="lux-auth-card-divider"></div>

            <div className="lux-auth-card-bottom">
              <div>
                <TrendingUp size={17} />
                <span>Grow with purpose</span>
              </div>
              <span className="lux-auth-card-arrow">
                <ArrowRight size={17} />
              </span>
            </div>
          </div>

          <div className="lux-auth-benefits">
            <div>
              <span className="lux-auth-benefit-icon">
                <BriefcaseBusiness size={17} />
              </span>
              <span>Meaningful opportunities</span>
            </div>
            <div>
              <span className="lux-auth-benefit-icon">
                <TrendingUp size={17} />
              </span>
              <span>A clearer career journey</span>
            </div>
          </div>
        </div>

        <div className="lux-auth-showcase-footer">
          <span>DESIGNED FOR WHAT'S NEXT</span>
          <span>© 2026 CAMPUSCONNECT</span>
        </div>
      </section>

      <section className="lux-auth-main">
        <div className="lux-auth-mobile-brand">
          <span className="lux-auth-brand-mark">
            <GraduationCap size={23} />
          </span>
          Campus<span>Connect.</span>
        </div>

        <div className="lux-auth-form-container">

          <div className="lux-auth-form-topline">
            <span>{register ? 'CREATE YOUR ACCOUNT' : 'MEMBER ACCESS'}</span>
            <span className="lux-auth-step">
              {register ? '01 / 02' : 'WELCOME'}
            </span>
          </div>

          <div className="lux-auth-heading">
            <div className="lux-auth-small-line"></div>

            <h2>
              {register
                ? <>Begin something <em>great.</em></>
                : <>Welcome <em>back.</em></>}
            </h2>

            <p>
              {register
                ? 'Create your account and take the first step towards your future.'
                : 'Your next opportunity is closer than you think. Sign in to continue.'}
            </p>
          </div>

          <form className="lux-auth-form" onSubmit={submit}>

            {register && (
              <>
                <label className="lux-auth-field">
                  <span>FULL NAME</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={change}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="lux-auth-field">
                  <span>ACCOUNT TYPE</span>
                  <select
                    name="role"
                    value={form.role}
                    onChange={change}
                  >
                    <option value="student">Student</option>
                    <option value="recruiter">Recruiter</option>
                  </select>
                </label>
              </>
            )}

            <label className="lux-auth-field">
              <span>EMAIL ADDRESS</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                placeholder="you@college.edu"
                autoComplete="email"
                required
              />
            </label>

            <label className="lux-auth-field">
              <span>PASSWORD</span>

              <div className="lux-auth-password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={change}
                  placeholder="Enter your password"
                  autoComplete={register ? 'new-password' : 'current-password'}
                  minLength="8"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {error && (
              <div className="lux-auth-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="lux-auth-submit"
              disabled={busy}
            >
              <span>
                {busy
                  ? 'PLEASE WAIT...'
                  : register
                    ? 'CREATE ACCOUNT'
                    : 'SIGN IN TO YOUR ACCOUNT'}
              </span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="lux-auth-switch">
            {register
              ? 'Already part of CampusConnect?'
              : 'New to CampusConnect?'}

            <Link to={register ? '/login' : '/register'}>
              {register ? 'Sign in' : 'Create an account'}
            </Link>
          </div>

          <div className="lux-auth-security">
            <ShieldCheck size={16} />
            <span>Your information is handled securely.</span>
          </div>
        </div>

        <div className="lux-auth-main-footer">
          <span>YOUR JOURNEY. YOUR FUTURE.</span>
          <span>MADE FOR AMBITION.</span>
        </div>
      </section>
    </main>
  );
}
