// Navbar
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Recruiter ATS</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>

        <Link to="/jobs">Jobs</Link>

        <Link to="/applicants">
          Applicants
        </Link>

        <Link to="/interviews">
          Interviews
        </Link>

        <Link to="/analytics">
          Analytics
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;