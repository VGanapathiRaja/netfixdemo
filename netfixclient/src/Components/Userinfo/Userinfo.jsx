import React, { useState, useEffect } from "react";

export default function Userinfo() {
  const [uacc, setUacc] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000")   
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setUacc(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>User Info</h2>

      {uacc.map((u) => (
        <p key={u._id}>{u.userEmail}</p>
      ))}
    </div>
  );
}
