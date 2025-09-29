import React from "react";
import "./Profile.css";

function Profile({ name, role, avatarUrl }) {
  return (
    <div className="profile-card">
      <img className="avatar" src={avatarUrl} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

export default Profile;
