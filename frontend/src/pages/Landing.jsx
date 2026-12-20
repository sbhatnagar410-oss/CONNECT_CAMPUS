
import { Link, Navigate } from 'react-router-dom';
import {
  GraduationCap,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Users,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Search,
  FileText,
  Target
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <main className="landing-page">

      <nav className="landing-navbar">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-icon">
            <GraduationCap size={25} />
          </span>
          <span>Campus<span>Connect</span></span>
        </Link>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="landing-nav-actions">
          <Link to="/login" className="landing-login">Log in</Link>
          <Link to="/register" className="landing-nav-cta">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <section className="landing-hero">
        <div className="landing-hero-content">
          <div className="landing-pill">
            <Sparkles size={14} />
            Your career journey starts here
          </div>

          <h1>
            Your Future.
            <br />
            Your Career.
            <br />
            <span>Your Opportunity.</span>
          </h1>

          <p>
            Connecting ambitious students with leading companies.
            Discover opportunities, showcase your skills, and take
            the next step towards your dream career.
          </p>

          <div className="landing-hero-actions">
            <Link to="/register" className="landing-primary-btn">
              Explore Opportunities <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="landing-secondary-btn">
              Sign in to your account
            </Link>
          </div>

          <div className="landing-trust">
            <div className="landing-trust-avatars">
              <span>S</span>
              <span>R</span>
              <span>C</span>
            </div>
            <div>
              <strong>One platform. Endless possibilities.</strong>
              <small>Students, recruiters and placement teams together.</small>
            </div>
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-glow"></div>

          <div className="landing-main-card">
            <div className="landing-card-top">
              <div>
                <span className="landing-card-label">CAREER OVERVIEW</span>
                <h3>Find your next opportunity</h3>
              </div>
              <span className="landing-card-icon">
                <BriefcaseBusiness size={22} />
              </span>
            </div>

            <div className="landing-search-box">
              <Search size={18} />
              <span>Search jobs, companies, skills...</span>
            </div>

            <div className="landing-opportunity">
              <div className="landing-company-icon google">G</div>
              <div className="landing-opportunity-info">
                <strong>Software Developer</strong>
                <span>Technology · Full Time</span>
              </div>
              <ArrowRight size={17} />
            </div>

            <div className="landing-opportunity">
              <div className="landing-company-icon microsoft">M</div>
              <div className="landing-opportunity-info">
                <strong>Graduate Engineer</strong>
                <span>Engineering · Full Time</span>
              </div>
              <ArrowRight size={17} />
            </div>

            <div className="landing-opportunity">
              <div className="landing-company-icon amazon">a</div>
              <div className="landing-opportunity-info">
                <strong>Business Analyst</strong>
                <span>Analytics · Full Time</span>
              </div>
              <ArrowRight size={17} />
            </div>

            <div className="landing-card-footer">
              <span><CheckCircle2 size={15} /> Opportunities waiting for you</span>
              <span className="landing-footer-dot"></span>
            </div>
          </div>

          <div className="landing-floating-card landing-float-top">
            <span className="landing-floating-icon"><Target size={19} /></span>
            <div>
              <strong>Find your match</strong>
              <small>Discover relevant roles</small>
            </div>
          </div>

          <div className="landing-floating-card landing-float-bottom">
            <span className="landing-floating-icon green"><ChartNoAxesCombined size={19} /></span>
            <div>
              <strong>Track your progress</strong>
              <small>Stay on top of applications</small>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-feature-strip">
        <div><BriefcaseBusiness /><span>Career Opportunities</span></div>
        <div><Building2 /><span>Company Connections</span></div>
        <div><Users /><span>Student Community</span></div>
        <div><ShieldCheck /><span>Organized Placements</span></div>
      </section>

      <section className="landing-section" id="features">
        <div className="landing-section-heading">
          <span>WHY CAMPUSCONNECT</span>
          <h2>Everything you need to move forward.</h2>
          <p>A simpler, smarter way to manage your campus placement journey.</p>
        </div>

        <div className="landing-feature-grid">
          <article className="landing-feature-card">
            <span className="landing-feature-icon purple"><Search /></span>
            <h3>Discover Opportunities</h3>
            <p>Explore job openings and find opportunities that match your skills and career goals.</p>
          </article>

          <article className="landing-feature-card">
            <span className="landing-feature-icon blue"><FileText /></span>
            <h3>Manage Applications</h3>
            <p>Apply for jobs and keep track of your application status from one place.</p>
          </article>

          <article className="landing-feature-card">
            <span className="landing-feature-icon orange"><Building2 /></span>
            <h3>Connect with Recruiters</h3>
            <p>Help companies discover talented students and manage their hiring process.</p>
          </article>
        </div>
      </section>

      <section className="landing-how" id="how-it-works">
        <div>
          <span className="landing-section-label">SIMPLE PROCESS</span>
          <h2>Your journey to a new opportunity starts with three steps.</h2>
        </div>

        <div className="landing-steps">
          <div className="landing-step">
            <span>01</span>
            <h3>Create your profile</h3>
            <p>Showcase your education, skills and experience.</p>
          </div>
          <div className="landing-step">
            <span>02</span>
            <h3>Explore and apply</h3>
            <p>Discover relevant openings and submit applications.</p>
          </div>
          <div className="landing-step">
            <span>03</span>
            <h3>Move towards success</h3>
            <p>Track updates and take the next step in your career.</p>
          </div>
        </div>
      </section>

      <section className="landing-cta" id="about">
        <div>
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Ready to turn your potential into opportunity?</h2>
          <p>Join CampusConnect and take control of your placement journey.</p>
        </div>
        <Link to="/register">
          Create Your Account <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="landing-footer">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-icon"><GraduationCap size={23} /></span>
          <span>Campus<span>Connect</span></span>
        </Link>
        <p>Connecting talent with opportunity.</p>
        <span>© {new Date().getFullYear()} CampusConnect. All rights reserved.</span>
      </footer>

    </main>
  );
}
