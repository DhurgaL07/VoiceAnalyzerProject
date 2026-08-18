import React from "react";
import {
  FaHome,
  FaMicrophone,
  FaChartLine,
  FaFileAlt,
  FaHistory,
  FaBullseye,
  FaCog,
  FaDownload,
  FaShareAlt,
  FaQuestionCircle,
  FaInfoCircle,
  FaCrown,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      {/* Logo */}

      <div className="sidebar-logo">
        <div className="logo-circle">
          🎤
        </div>

        <h2>AI Voice Analyzer</h2>
      </div>

      {/* Main Menu */}

      <div className="sidebar-section">
        <p className="sidebar-title">
          DASHBOARD
        </p>

        <ul>

          <li className="active">
            <FaHome />
            Dashboard
          </li>

        </ul>
      </div>

      {/* Tools */}

      <div className="sidebar-section">
        <p className="sidebar-title">
          TOOLS
        </p>

        <ul>

          <li>
            <FaMicrophone />
            Voice Recorder
          </li>

          <li>
            <FaChartLine />
            Real-time Analysis
          </li>

          <li>
            <FaFileAlt />
            Reports
          </li>

          <li>
            <FaHistory />
            History
          </li>

          <li>
            <FaChartLine />
            Statistics
          </li>

          <li>
            <FaBullseye />
            Goals
          </li>

          <li>
            <FaCog />
            Settings
          </li>

        </ul>
      </div>

      {/* More */}

      <div className="sidebar-section">
        <p className="sidebar-title">
          MORE
        </p>

        <ul>

          <li>
            <FaDownload />
            Download Reports
          </li>

          <li>
            <FaShareAlt />
            Share Feedback
          </li>

          <li>
            <FaQuestionCircle />
            Help & Support
          </li>

          <li>
            <FaInfoCircle />
            About
          </li>

        </ul>
      </div>

      {/* Upgrade Card */}

      <div className="upgrade-card">

        <FaCrown className="crown-icon" />

        <h3>Upgrade to Pro</h3>

        <p>
          Unlock advanced analytics,
          custom goals and AI insights.
        </p>

        <button>
          Upgrade Now
        </button>

      </div>

    </div>
  );
}

export default Sidebar;