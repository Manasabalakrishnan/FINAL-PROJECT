// Applicant Management
import {
  useEffect,
  useState
} from "react";

import api from "../services/api";

function Applicants() {
  const [
    applicants,
    setApplicants
  ] = useState([]);

  useEffect(() => {
    loadApplicants();
  }, []);

  const loadApplicants =
    async () => {
      const res =
        await api.get(
          "/applications"
        );

      setApplicants(
        res.data
      );
    };

  return (
    <div className="page">
      <h1>
        Applicants
      </h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>

            <th>Email</th>

            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {applicants.map(
            app => (
              <tr
                key={app._id}
              >
                <td>
                  {
                    app.candidateName
                  }
                </td>

                <td>
                  {app.email}
                </td>

                <td>
                  {app.status}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Applicants;