import React from "react";
import sitelogo from "../Assets/Images/logo_new.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Footer() {
  const loginData = useSelector((state) => state.data.loginData);
  const navigate = useNavigate();

  return (
    <div className="footer">
      <div className="footer_upper_sec">
        <div className="container">
          <figure className="footer_logo">
            <img src={sitelogo} alt=""  onClick={() => {
              navigate(loginData.type == 1 ? '/jobseeker/home' : '/employer/home');
              window.scrollTo(0,0)
            }} style={{cursor: 'pointer'}} />
          </figure>
          <p className="footer_discrp">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <ul className="d-flex footer_links_ul">
            <li>
              <Link to={`${loginData.type == 1 ? '/jobseeker/home' : '/employer/home'}`} className="footer_link">
                Home
              </Link>
            </li>
            <li>
              <Link to={`${loginData.type == 1 ? '/jobseeker/myconnections' : '/employer/myconnection-emp'}`} className="footer_link">
                My Connections
              </Link>
            </li>
            <li>
              <Link to={`${loginData.type == 1 ? '/jobseeker/jobs' : '/employer/job-manangement'}`} className="footer_link">
                Jobs
              </Link>
            </li>
            <li>
              <Link to={`${loginData.type == 1 ? '/jobseeker/chats' : '/employer/chats'}`} className="footer_link">
                Messages
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="footer_link">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="d-flex copy_right_sec">
        <p className="copy_right_left_text">Lorem Corporation © 2024</p>
        <div className="d-flex copy_right_links">
            <Link to="/privacy-policy" className="footer_link">
                Privacy Policy
            </Link>
            <div className="divider"></div>
            <Link to="/terms-conditions" className="footer_link">
              Terms & conditions
            </Link>
          </div>
      </div>
    </div>
  );
}

export default Footer;
