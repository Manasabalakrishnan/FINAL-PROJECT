function AnalyticsCards({
  analytics
}) {
  return (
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
        <h3>
          Active Jobs
        </h3>

        <p>
          {
            analytics.activeJobs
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

      <div className="card">
        <h3>Hired</h3>

        <p>
          {analytics.hired}
        </p>
      </div>
    </div>
  );
}

export default AnalyticsCards;