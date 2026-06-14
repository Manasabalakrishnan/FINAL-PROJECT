import StatusDropdown from "./StatusDropdown";

function ApplicantTable({
  applicants,
  updateStatus
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>

          <th>Email</th>

          <th>Phone</th>

          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {applicants.map(
          applicant => (
            <tr
              key={
                applicant._id
              }
            >
              <td>
                {
                  applicant.candidateName
                }
              </td>

              <td>
                {
                  applicant.email
                }
              </td>

              <td>
                {
                  applicant.phone
                }
              </td>

              <td>
                <StatusDropdown
                  value={
                    applicant.status
                  }
                  onChange={e =>
                    updateStatus(
                      applicant._id,
                      e.target.value
                    )
                  }
                />
              </td>
            </tr>
          )
        )}
      </tbody>
    </table>
  );
}

export default ApplicantTable;