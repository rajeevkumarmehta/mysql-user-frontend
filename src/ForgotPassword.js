import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/forgot-password", { email });
      alert("Reset link sent to email");
    } catch {
      alert("Email not found");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Forgot Password</h2>
      <input
        type="email"
        placeholder="Enter email"
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Send Reset Link</button>
    </form>
  );
}