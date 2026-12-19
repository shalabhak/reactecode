import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Jan", value: 10 },
  { name: "Feb", value: 20 },
  { name: "Mar", value: 30 }
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", background: "#f5f6fa", minHeight: "100vh" }}>
      <h1>Dashboard</h1>

      {/* Cards */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>
          <h3>Total Employees</h3>
          <h1>53</h1>
        </div>

        <div style={cardStyle}>
          <h3>Employees Present</h3>
          <h1>44</h1>
        </div>

        <div style={cardStyle}>
          <h3>On Leave</h3>
          <h1>9</h1>
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Button */}
      <button
        onClick={() => navigate("/employees")}
        style={{ marginTop: "20px" }}
      >
        Go to Employees
      </button>
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  width: "200px"
};

export default Dashboard;