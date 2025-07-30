import { Component } from "react";
import { BsAppIndicator } from "react-icons/bs";



class Footer extends Component {
    state = {  } 
    render() { 
        return (
            <>
<footer class="bg-dark text-white pt-5 pb-3">
  <div class="container">
    <div class="row">

      <div class="col-6 col-md-3 mb-4">
        <h5 class="fw-bold">Abstract</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-white text-decoration-none">Start Trial</a></li>
          <li><a href="#" class="text-white text-decoration-none">Pricing</a></li>
          <li><a href="#" class="text-white text-decoration-none">Download</a></li>
        </ul>
      </div>

      <div class="col-6 col-md-3 mb-4">
        <h5 class="fw-bold">Resources</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-white text-decoration-none">Blog</a></li>
          <li><a href="#" class="text-white text-decoration-none">Help Center</a></li>
          <li><a href="#" class="text-white text-decoration-none">Release Notes</a></li>
          <li><a href="#" class="text-white text-decoration-none">Status</a></li>
        </ul>
      </div>

      <div class="col-6 col-md-3 mb-4">
        <h5 class="fw-bold">Community</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-white text-decoration-none">Twitter</a></li>
          <li><a href="#" class="text-white text-decoration-none">LinkedIn</a></li>
          <li><a href="#" class="text-white text-decoration-none">Facebook</a></li>
          <li><a href="#" class="text-white text-decoration-none">Dribbble</a></li>
          <li><a href="#" class="text-white text-decoration-none">Podcast</a></li>
        </ul>
      </div>

      <div class="col-6 col-md-3 mb-4">
        <h5 class="fw-bold">Company</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-white text-decoration-none">About Us</a></li>
          <li><a href="#" class="text-white text-decoration-none">Careers</a></li>
          <li><a href="#" class="text-white text-decoration-none">Legal</a></li>
        </ul>
        <div class="mt-3">
          <h6 class="fw-bold">Contact Us</h6>
          <a href="mailto:info@goabstract.com" class="text-white text-decoration-none">info@goabstract.com</a>
        </div>
      </div>
    </div>

    <div class="text-center border-top border-secondary pt-3 mt-4">
      <BsAppIndicator className="fs-1"/>
      <p class="mb-0">&copy; Copyright 2025</p>
      <p class="mb-0">Abstract Studio Design, Inc.</p>
      <p class="mb-0">All rights reserved</p>
    </div>
  </div>
</footer>

            </>
        );
    }
}
 
export default Footer;