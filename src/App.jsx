import React from "react";
import Profile from "./Profile";
import avatarMan from "./assets/captain_4180433.png";
import avatarMan2 from "./assets/man_4179639.png";
import avatarMan3 from "./assets/creature_4180436.png"
import woman from "./assets/woman_4179738.png";
import woman2 from "./assets/woman_4180437.png";
import woman3 from "./assets/cyborg_4179927.png";
import woman4 from "./assets/creature_4179681.png"
import "./App.css";

function App() {
  const users = [
    {
      name: "Leanne Graham",
      role: "Frontend Developer",
      avatarUrl: avatarMan
    },
    {
      name: "Ervin Howell",
      role: "Backend Developer",
      avatarUrl: avatarMan2
    },
    {
      name: "Clementine Bauch",
      role: "UI/UX Designer",
      avatarUrl: woman
    },
    {
      name: "Patricia Lebsack",
      role: "Project Manager",
      avatarUrl: woman2
    },
    {
      name: "Chelsey Dietrich",
      role: "QA Engineer",
      avatarUrl: woman3
    },
    {
      name: "Mrs. Dennis Schulist",
      role: "DevOps Engineer",
      avatarUrl: woman4
    },
    {
      name: "Kurtis Weissnat",
      role: "Team Lead",
      avatarUrl: avatarMan3
    }
  ];

  return (
    <div className="App">
      <div className="profiles-container">
        {users.map((user, index) => (
          <Profile
            key={index}
            name={user.name}
            role={user.role}
            avatarUrl={user.avatarUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
