// Interview Management
import {
  useEffect,
  useState
} from "react";

import api from "../services/api";

function Interviews() {
  const [
    interviews,
    setInterviews
  ] = useState([]);

  useEffect(() => {
    loadInterviews();
  }, []);

  const loadInterviews =
    async () => {
      const res =
        await api.get(
          "/interviews"
        );

      setInterviews(
        res.data
      );
    };

  return (
    <div className="page">
      <h1>
        Interviews
      </h1>

      {interviews.map(
        interview => (
          <div
            key={
              interview._id
            }
            className="card"
          >
            <h3>
              {
                interview.mode
              }
            </h3>

            <p>
              {new Date(
                interview.interviewDate
              ).toLocaleDateString()}
            </p>

            <p>
              {
                interview.status
              }
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default Interviews;