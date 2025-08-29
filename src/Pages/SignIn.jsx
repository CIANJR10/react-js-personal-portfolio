// src/pages/SignIn.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../Context/AuthContext"; // ✅ use AuthContext
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import "./SignIn.css";

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ use login from context

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Email + Password sign in
  const handleEmailPasswordSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password); // ✅ uses AuthContext login
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Google sign in (still direct, since context only has email/password for now)
  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-wrapper">
      <div className="signin-box">
        <h2>Welcome Back</h2>

        {error && <div className="error-message">{error}</div>}

        <form className="signin-form" onSubmit={handleEmailPasswordSignIn}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group" style={{ position: "relative" }}>
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
            <div className="forgot-password">
              <a href="/reset-password">Forgot password?</a>
            </div>
          </div>

          <button className="signin-button" type="submit" disabled={loading}>
            {loading ? <div className="spinner" /> : "Sign In"}
          </button>
        </form>

        <div className="divider"><span>OR</span></div>

        <button className="google-button" onClick={handleGoogleSignIn} disabled={loading}>
          <FcGoogle size={20} />
          Sign in with Google
        </button>

        <p className="signup-link">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
