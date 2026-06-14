// Recruitment Analytics
import {
  useEffect,
  useState
} from "react";

import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

function Analytics() {
  const [data, setData] =
    useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData =
    async () => {
      const res =
        await api.get(
          "/analytics"
        );

      setData(res.data);
    };

  const chartData = [
    {
      name: "Jobs",
      value:
        data.totalJobs || 0
    },
    {
      name: "Applicants",
      value:
        data.totalApplicants ||
        0
    },
    {
      name: "Shortlisted",
      value:
        data.shortlisted ||
        0
    },
    {
      name: "Hired",
      value:
        data.hired || 0
    }
  ];

  return (
    <div className="page">
      <h1>
        Analytics
      </h1>

      <BarChart
        width={700}
        height={300}
        data={chartData}
      >
        <XAxis
          dataKey="name"
        />

        <YAxis />

        <Tooltip />

        <Bar dataKey="value" />
      </BarChart>
    </div>
  );
}

export default Analytics;