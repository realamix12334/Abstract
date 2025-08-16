import { Component } from "react";
import { BsAppIndicator } from "react-icons/bs";

class Footer extends Component {
  state = {};
  render() {
    return (
      <>
        <footer className="bg-dark text-white pt-5 pb-3">
          <div className="container">
            <div className="row">
              {/* Column 1 - Abstract */}
              <div className="col-6 col-md-3 mb-4">
                <h5 className="fw-bold">Abstract</h5>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white text-decoration-none">Start Trial</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Pricing</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Download</a></li>
                </ul>
              </div>

              {/* Column 2 - Resources */}
              <div className="col-6 col-md-3 mb-4">
                <h5 className="fw-bold">Resources</h5>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white text-decoration-none">Blog</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Help Center</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Release Notes</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Status</a></li>
                </ul>
              </div>

              {/* Column 3 - Community */}
              <div className="col-6 col-md-3 mb-4">
                <h5 className="fw-bold">Community</h5>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white text-decoration-none">Twitter</a></li>
                  <li><a href="#" className="text-white text-decoration-none">LinkedIn</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Facebook</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Dribbble</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Podcast</a></li>
                </ul>
              </div>

              {/* Column 4 - Company */}
              <div className="col-6 col-md-3 mb-4">
                <h5 className="fw-bold">Company</h5>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-white text-decoration-none">About Us</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Careers</a></li>
                  <li><a href="#" className="text-white text-decoration-none">Legal</a></li>
                </ul>

                {/* Contact Info */}
                <div className="mt-3">
                  <h6 className="fw-bold">Contact Us</h6>
                  <a href="mailto:info@goabstract.com" className="text-white text-decoration-none">
                    info@goabstract.com
                  </a>
                </div>
              </div>
            </div>

            {/* Footer bottom */}
            <div className="text-center border-top border-secondary pt-3 mt-4">
              <BsAppIndicator className="fs-1" />
              <p className="mb-0">&copy; Copyright 2025</p>
              <p className="mb-0">Abstract Studio Design, Inc.</p>
              <p className="mb-0">All rights reserved</p>
            </div>
          </div>
        </footer>
      </>
    );
  }
}

export default Footer;
