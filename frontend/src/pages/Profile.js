import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {

const navigate = useNavigate();

return ( <div className="profile-container">

  <div className="profile-card">

    <img
      src="https://via.placeholder.com/120"
      alt="profile"
      className="profile-image"
    />

    <h2>Dhurga</h2>

    <p>
      dhurga@email.com
    </p>

    <div className="stats">

      <div>
        <h3>15</h3>
        <p>Analyses</p>
      </div>

      <div>
        <h3>87%</h3>
        <p>Grammar</p>
      </div>

      <div>
        <h3>84%</h3>
        <p>Communication</p>
      </div>

      <div>
        <h3>81%</h3>
        <p>Confidence</p>
      </div>

    </div>

    <button
      className="profile-btn"
      onClick={() =>
        navigate("/dashboard")
      }
    >
      Dashboard
    </button>

  </div>

</div>

);
}

export default Profile;
