import { Link, useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";

function Login() {
const navigate = useNavigate();

return ( <div className="auth-container">

  <div className="auth-card">

    <h1>🎤 AI Voice Analyzer</h1>

    <p>Welcome Back</p>

    <input
      type="email"
      placeholder="Email"
      className="auth-input"
    />

    <input
      type="password"
      placeholder="Password"
      className="auth-input"
    />

    <button
      className="auth-btn"
      onClick={() => navigate("/dashboard")}
    >
      Login
    </button>

    <p>
      Don't have an account?{" "}
      <Link to="/signup">
        Sign Up
      </Link>
    </p>

  </div>

</div>
);
}

export default Login;
