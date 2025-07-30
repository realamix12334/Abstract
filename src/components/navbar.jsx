import React, { useState } from "react";
import { BsAppIndicator } from "react-icons/bs";
import { AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <nav className="navbar navbar-expand-sm navbar-dark bg-dark py-3">
      <div className="container-fluid my-2 d-flex align-items-center justify-content-between">  
        <div className="d-flex align-items-center px-lg-5 ms-lg-5">
          <BsAppIndicator className="text-white fs-2 me-2 ms-3" />
          <h5 className="text-white mb-0 fs-4 fs-sm-5 me-2">Abstract</h5>
          <h5 className="text-white mb-0 fs-3 me-2">|</h5>
          <h5 className="text-white mb-0 fs-4 fs-sm-5">Help Center</h5>
        </div>

        <button
          className="navbar-toggler me-3 border-0"
          type="button"
          onClick={toggleNavbar}
          aria-controls="navbarContent"
          aria-expanded={!isCollapsed}
          aria-label="Toggle navigation"
        >
          {isCollapsed ? (
            <span className="navbar-toggler-icon"></span>
          ) : (
            <AiOutlineClose className="text-white fs-1" />
          )}
        </button>
      </div>

        <div
          className={`navbar-collapse bg-dark ${
            isCollapsed ? "collapse" : "show"
          } ${!isCollapsed ? "mobile-overlay" : ""}`}
          id="navbarContent"
        >

        {/* Mobile */}
        <div className="d-flex d-sm-none flex-column align-items-center text-center w-100 py-5 gap-3">
          <button className="btn text-white fs-3" style={{ background: "none", border: "none" }}>
            Submit a request
          </button>
          <hr className="text-white w-50 border-2 m-0" />
          <button
            className="btn text-white fs-3"
            style={{ background: "none", border: "none" }}
          >
            Sign in
          </button>
        </div>
        {/* Desktop */}
        <form className="d-none d-sm-flex ms-auto mt-2 mt-sm-0 me-5 text-nowrap px-lg-5">
          <button className="btn btn-dark btn-outline-light me-3 px-4 fs-4">
            Submit a request
          </button>
          <button
            className="btn text-white px-4 fs-4"
            type="button"
            style={{ backgroundColor: "#4C5FD5" }}
          >
            Sign in
          </button>
        </form>
      </div>
    </nav>
  );
};

export default Navbar;
