import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `http://localhost:5000/reset-password/${token}`,
        { password }
      );
      alert("Password reset successful");
      window.location.href = "/login";
    } catch {
      alert("Invalid or expired link");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Reset Password</h2>
      <input
        type="password"
        placeholder="New password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Reset Password</button>
    </form>
  );
}