import React from "react";
import "./ProfileCard.css"; // external CSS

function ProfileCard(props) {
  // Inline styling
  const cardStyle = {
    backgroundColor: "#f9f9f9",
    border: "2px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    width: "280px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "20px auto",
  };

  const nameStyle = {
    color: "darkblue",
    fontSize: "22px",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{props.name}</h2>
      <p className="profile-age">Age: {props.age}</p>
      <p className="profile-location">Location: {props.location}</p>
    </div>
  );
}

export default ProfileCard;
