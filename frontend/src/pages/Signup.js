import { Link, useNavigate } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {

const navigate = useNavigate();

return ( <div className="auth-container">

  <div className="auth-card">

    <h1>✨ Create Account</h1>

    <input
      type="text"
      placeholder="Full Name"
      className="auth-input"
    />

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
      onClick={() =>
        navigate("/dashboard")
      }
    >
      Create Account
    </button>

    <p>
      Already have an account?
      <Link to="/">
        Login
      </Link>
    </p>

  </div>

</div>

);
}

export default Signup;
