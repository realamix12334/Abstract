import React, { useEffect } from "react";
import { ScrollSpy } from "bootstrap";

function Support() {
  useEffect(() => {
    // Enable Bootstrap ScrollSpy
    document.body.style.position = "relative";
    document.body.setAttribute("data-bs-spy", "scroll");
    document.body.setAttribute("data-bs-target", "#navbar-example3");
    document.body.setAttribute("data-bs-offset", "300");

    const scrollSpy = new ScrollSpy(document.body, {
      target: "#navbar-example3",
      offset: 300,
    });

    // Custom style for active nav links
    const style = document.createElement("style");
    style.innerHTML = `
      .nav-link.active {
        background-color: #4e62c5 !important;
        color: white !important;
        border-radius: 6px;
        padding: 8px 12px;
      }
    `;
    document.head.appendChild(style);

    return () => {
      scrollSpy.dispose();
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Main content */}
        <div className="col-6 ms-5" style={{ paddingTop: "150px" }}>
          {/* Section 1 */}
          <p className="fs-5 p-3 d-flex rounded-3" id="section1" style={{backgroundColor: "#f6e58d"}}>
            <h1 className="pe-3">*</h1>
            Support hours are Monday-Friday 05:00-18:00 Pacific Time. We observe all U.S. holidays.
          </p>

          <p className="fs-5 mt-4">
            Unable to sign in?
            <u className="ms-1">Reach us here.</u>
          </p>

          {/* Contact support instructions */}
          <div className="container my-4">
            <div className="card-body">
              <h2 className="card-title mb-4">Contact support</h2>
              <ol className="ps-3 fs-5 ms-5">
                <li>
                  Select the <span className="badge bg-light text-secondary">ⓘ</span> icon in the app.
                  <ul>
                    <li>Web app: lower left corner</li>
                    <li>Desktop app: upper right corner</li>
                  </ul>
                </li>
                <li>Select <strong>Contact Support</strong>.</li>
                <li>Choose <strong>Topic</strong>, enter <strong>Subject</strong> and <strong>Description</strong>.</li>
                <li>Attach files if needed.</li>
                <li>Click <strong>Send to Support</strong>.</li>
              </ol>
            </div>
          </div>

          {/* Section 2 - Billing */}
          <h2 className="mt-5" id="section2">Ask questions about subscriptions and billing</h2>
          <div className="container my-4 mt-5">
            <div className="alert alert-warning d-flex align-items-start" role="alert" style={{backgroundColor: "#f6e58d"}}>
              <h1 className="me-2">*</h1>
              <span className="fs-5 ms-3 text-black">
                Admins can manage billing in the 
                <a href="#" className="text-decoration-underline ms-2 text-black">web app</a> 
                (add seats, manage details, view invoices).
              </span>
            </div>
          </div>

          <p className="fs-5 mt-5">For security, Support needs credit card info if you are not an admin:</p>
          <ul className="fs-5 ms-5">
            <li className="mt-2">Name on the card</li>
            <li className="mt-2">Last 4 digits</li>
            <li className="mt-2">Expiration date</li>
            <li className="mt-2">Screenshot of last charge</li>
          </ul>

          <p className="fs-5">
            If not admin and no card info, <u className="ms-1">locate your admin</u>.
          </p>

          {/* Section 3 - Sales */}
          <h2 id="section3">Make a sales inquiry</h2>
          <p className="fs-5 mt-3">
            Are you a software reseller? Please <u>get in touch with our Sales Team</u>.
          </p>
          <p className="fs-5" style={{paddingBottom: "100px"}}>
            Enterprise customers: contact your success manager for renewal.
          </p>
        </div>

        {/* Sidebar navigation */}
        <div className="col-4" style={{marginLeft: "200px"}}>
          <nav id="sidebarMenu" className="position-sticky" style={{ top: "100px" }}>
            <nav id="navbar-example3" className="nav flex-column" tabIndex="0">
              <a className="nav-link fs-5 text-black" style={{marginRight: "110px", marginTop: "100px"}} href="#section1">
                Contact support
              </a>
              <a className="nav-link fs-5 text-black" style={{marginRight: "110px"}} href="#section2">
                Subscriptions & billing
              </a>
              <a className="nav-link fs-5 text-black rounded-2" style={{marginRight: "110px", marginBottom: "100px"}} href="#section3">
                Sales inquiry
              </a>
            </nav>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Support;
