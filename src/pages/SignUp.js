import React, { useState } from "react";

export const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.password
    ) {
      alert("Please fill everything out.");
      return;
    }

    console.log("User Data:", formData);
  };

  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  };

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "30px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    width: "350px",
    backgroundColor: "white",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ margin: "0 0 10px 0" }}>Sign Up</h2>
        <input
          style={inputStyle}
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
        />
        <input
          style={inputStyle}
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
        />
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
        <button
          onClick={handleSignUp}
          style={{
            backgroundColor: "#4f6ef7",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "10px",
          }}
        >
          Sign Up
        </button>
        <small style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account? Sign In
        </small>
      </div>
    </div>
  );
};

export default SignUp;
