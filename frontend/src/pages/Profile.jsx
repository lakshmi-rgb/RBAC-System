import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] =
    useState({});

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/profile",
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
        setUser(res.data)
      );
  }, []);

  return (
    <div>
      <h2>Profile</h2>

      <p>
        Name:
        {user.fullName}
      </p>

      <p>
        Email:
        {user.email}
      </p>

      <p>
        Role:
        {user.role}
      </p>

      <p>
        Created:
        {user.createdAt}
      </p>
    </div>
  );
}

export default Profile;