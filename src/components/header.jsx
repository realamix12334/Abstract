import React, { useState, useEffect, useRef } from "react";
import { BsArrowRightShort } from "react-icons/bs";
import { useLocation, Link } from "react-router-dom";
import './header.css';

const Header = () => {
  const [query, setQuery] = useState(""); // Search input value
  const [filtered, setFiltered] = useState([]); // Filtered suggestions
  const searchBoxRef = useRef(null); // Ref for click outside detection

  const location = useLocation();
  const isHome = location.pathname === "/"; // Check if home page

  // Search suggestions
  const suggestions = [
    { text: "Branches", url: "/branches" },
    { text: "Manage your account", url: "/account" },
    { text: "Manage organizations, teams, and projects", url: "/teams" },
    { text: "Manage billing", url: "/billing" },
    { text: "Authenticate to Abstract", url: "/auth" },
    { text: "Abstract support", url: "/support" },
  ];

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setFiltered([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter suggestions as user types
  const handleChange = (e) => {
    const value = e.target.value;
    const filteredSuggestions = suggestions.filter((item) =>
      item.text.toLowerCase().includes(value.toLowerCase())
    );
    setQuery(value);
    setFiltered(filteredSuggestions);
  };

  // Select a suggestion
  const handleSelect = (item) => {
    setQuery(item.text);
    setFiltered([]);
    window.location.href = item.url; // Navigate to URL
  };

  // Press Enter to select first suggestion
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && filtered.length > 0) {
      handleSelect(filtered[0]);
    }
  };

  // Get page header title based on URL
  const getHeaderTitle = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes("branches")) return "Using Abstract";
    if (path.includes("account")) return "Manage your account";
    if (path.includes("teams")) return "Manage organizations, teams, and projects";
    if (path.includes("billing")) return "Manage billing";
    if (path.includes("auth")) return "Authenticate to Abstract";
    if (path.includes("support")) return "Contact Support";
    if (path.includes("request")) return "Contact Support";
    return "How can we help?";
  };

  // Get page subtitle based on URL
  const getSubTitle = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes("branches")) return "Abstract lets you manage, version, and document your designs in one place.";
    if (path.includes("account")) return "Configure your account settings, such as your email, profile details, and password.";
    if (path.includes("teams")) return "Use Abstract organizations, teams, and projects to organize your people and your work.";
    if (path.includes("billing")) return "Change subscriptions and payment details.";
    if (path.includes("auth")) return "Set up and configure SSO, SCIM, and Just-in-Time provisioning.";
    return "";
  };

  return (
    <header
      className="d-flex flex-column justify-content-center"
      style={{ backgroundColor: "#dadbf1", minHeight: "350px" }}
    >
      {isHome ? (
        // Home page header with search
        <div className="container-fluid text-center d-flex flex-column justify-content-center">
          <h1 className="fw-semibold header-title home">{getHeaderTitle()}</h1>

          <div className="d-flex justify-content-center">
            <div
              className="position-relative"
              style={{ width: "750px" }}
              ref={searchBoxRef}
            >
              <input
                type="text"
                placeholder="Search"
                className="my-4 rounded-1 p-3 border-2 form-control"
                style={{ height: "70px"}}
                value={query}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />
              <a
                className="fs-2 text-dark position-absolute translate-middle-y"
                style={{ right: "15px", top: "55px", cursor: "pointer" }}
              >
                <BsArrowRightShort />
              </a>

              {/* Suggestion dropdown */}
              {filtered.length > 0 && (
                <ul
                  className="list-group position-absolute w-100 shadow"
                  style={{ zIndex: 999, top: "100%" }}
                >
                  {filtered.map((item, index) => (
                    <li
                      key={index}
                      className="list-group-item list-group-item-action"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSelect(item)}
                    >
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : (
        // Inner pages header with breadcrumb
        <div className="container text-start px-5 py-4">
          <nav className="breadcrumb" style={{ fontSize: "14px", color: "#333" }}>
            <Link to="/" className="text-dark text-decoration-none">Abstract</Link>
            <span className="mx-2">{">"}</span>
            <span className="fw-semibold">{getHeaderTitle()}</span>
          </nav>

          <h1 className="fw-medium display-5" style={{fontSize:'clamp(45px,5vw,80px)'}}>
            {getHeaderTitle()}
          </h1>
          <p className="mt-2 fs-5">{getSubTitle()}</p>
        </div>
      )}
    </header>
  );
};

export default Header;
