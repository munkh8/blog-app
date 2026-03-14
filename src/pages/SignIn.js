import React, { useState } from "react";
import { Link } from "react-router-dom";

export const SignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignIn = () => {
    if (!formData.email || !formData.password) {
      alert("Please fill everything out.");
      return;
    }

    console.log("Sign In Data:", formData);
  };

  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  };

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "40px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    width: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    backgroundColor: "white",
  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
  };

  const buttonStyle = {
    backgroundColor: "#4f6ef7",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={{ margin: "0 0 20px 0", fontSize: "32px" }}>Sign In</h1>

        <input
          style={inputStyle}
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          style={inputStyle}
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button style={buttonStyle} onClick={handleSignIn}>
          Sign In
        </button>

        <small
          style={{ marginTop: "15px", textAlign: "center", color: "#666" }}
        >
          Don't have an account?{" "}
          <Link
            to="/sign-up"
            style={{ color: "#4f6ef7", textDecoration: "none" }}
          >
            Sign Up
          </Link>
        </small>
      </div>
    </div>
  );
};

export default SignIn;
