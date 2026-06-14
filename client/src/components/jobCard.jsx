function JobCard({
  job,
  onStatusChange
}) {
  return (
    <div className="card">
      <h3>{job.title}</h3>

      <p>{job.company}</p>

      <p>{job.location}</p>

      <p>
        Status:
        <strong>
          {job.status}
        </strong>
      </p>

      <select
        value={job.status}
        onChange={e =>
          onStatusChange(
            job._id,
            e.target.value
          )
        }
      >
        <option value="Open">
          Open
        </option>

        <option value="Closed">
          Closed
        </option>
      </select>
    </div>
  );
}

export default JobCard;