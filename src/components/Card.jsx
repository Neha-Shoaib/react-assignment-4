import React from "react";
import profile from "../assets/profile.jpg";

export default function Card() {
  return (
    <div className="card">
      <img
        src={profile}
        alt="Profile"
        className="profile-pic"
      />

      <h2 className="name">Neha Shoaib</h2>

      <p className="description">
        Neha is a passionate web developer who loves building modern UIs and
        learning new things daily.
      </p>

      <button className="follow-button">Follow</button>
    </div>
  );
}


