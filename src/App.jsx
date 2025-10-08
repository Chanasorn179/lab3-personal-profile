import React from "react";
import ProfileCard from "./ProfileCard";
import "./ProfileCard.css";

function App() {
  const myProfile = {
    name: "ชนสรณ์ บุตรถา",
    studentId: "67543210025-2",
    major: "วิศวกรรมซอฟต์แวร์",
    year: 2,
    age: 19,
    gpa: 3.14,
    email: "chanasorn.eaf@gmail.com",
    hobbies: ["เขียนโปรแกรม", "ดูอนิเมะ", "เล่นเกม", "เดินเล่น", "ฟังเพลง"],
    skills: ["JavaScript", "React.js", "Node.js", "MySQL", "HTML/CSS"],
    socialLinks: [
      { platform: "GitHub", url: "https://github.com/Chanasorn179" },
      { platform: "Facebook", url: "https://facebook.com" },
      { platform: "LinkedIn", url: "https://linkedin.com/" },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)",
        padding: "20px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#333", fontSize: "32px", margin: "20px 0" }}>
          🎓 Personal Profile Card
        </h1>
        <p style={{ color: "#666", fontSize: "16px" }}>
          Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
        </p>
      </div>

      <ProfileCard profile={myProfile} />
    </div>
  );
}

export default App;
