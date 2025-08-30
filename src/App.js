import React from "react";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Mini Project 1: Profile Card</h1>
      <ProfileCard name="John Doe" age="25" location="New York, USA" />
    </div>
  );
}

export default App;
