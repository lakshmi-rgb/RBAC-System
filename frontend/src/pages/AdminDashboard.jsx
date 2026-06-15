import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [stats, setStats] =
    useState({});

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/dashboard/stats",
        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem(
                "token"
              ),
          },
        }
      )
      .then((res) =>
        setStats(res.data)
      );
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>
        Total Users:
        {stats.totalUsers}
      </h3>

      <h3>
        Admins:
        {stats.admins}
      </h3>

      <h3>
        Instructors:
        {stats.instructors}
      </h3>

      <h3>
        Students:
        {stats.students}
      </h3>
    </div>
  );
}

export default AdminDashboard;