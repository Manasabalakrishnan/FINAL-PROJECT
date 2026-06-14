// Recruiter Dashboard
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [analytics, setAnalytics] =
    useState({});

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics =
    async () => {
      try {
        const res =
          await api.get("/analytics");

        setAnalytics(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="page">
      <h1>
        Recruiter Dashboard
      </h1>

      <div className="cards">
        <div className="card">
          <h3>Total Jobs</h3>
          <p>
            {
              analytics.totalJobs
            }
          </p>
        </div>

        <div className="card">
          <h3>Active Jobs</h3>
          <p>
            {
              analytics.activeJobs
            }
          </p>
        </div>

        <div className="card">
          <h3>
            Closed Jobs
          </h3>
          <p>
            {
              analytics.closedJobs
            }
          </p>
        </div>

        <div className="card">
          <h3>
            Applicants
          </h3>
          <p>
            {
              analytics.totalApplicants
            }
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;