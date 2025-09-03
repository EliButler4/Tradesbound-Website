import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import loginimg from "../Assets/Images/image.png";
import { IoMdArrowRoundBack } from "react-icons/io";
function ChooseProfile() {
  const navigate = useNavigate();
  // jobseeker=1 and employer=2
  const [selected, setSelected] = useState(1);
  const handleSelect = (option) => {
    setSelected(option);
  };

  return (
    <>
      <section className="login-section">
      <div className="new-job-seker">

<Link className="back-home" to="/"> <IoMdArrowRoundBack />
    Back to home</Link>
</div>
        <div className="container">
          {/* <Header /> */}
          <Row className="row-min-h">
            <Col lg={6} className="dnone-mobile">
              <div className="upper-fig-main-login">
                <figure className="login-img-main">
                  <img src={loginimg} alt="" />
                </figure>
              </div>
            </Col>
            <Col lg={6}>
              <div className="inner-login-mian choose-plan">
                <div className="loginupper-right">
                  <h2>Choose Your Profile</h2>
                  <p className="forg-pass-text">Choose Job Seeker / Employer</p>
                  <div className="d-flex signup_page_row">
                    <div
                      className={`howItWork_col signup_page_box ${
                        selected === 1 ? "selected" : ""
                      }`}
                      onClick={() => handleSelect(1)}>
                      <h3 className="heading">I am a Job Seeker</h3>
                      <p className="discrp">
                        Find top-rated accountants to meet your needs. Post jobs
                        for free and receive bids from experts.
                      </p>
                    </div>
                    <div
                      className={`howItWork_col signup_page_box ${
                        selected === 2 ? "selected" : ""
                      }`}
                      onClick={() => handleSelect(2)}>
                      <h3 className="heading">I am an Employer</h3>
                      <p className="discrp">
                        Join our platform to connect with clients looking for
                        accounting services. Bid on jobs and grow your business.
                      </p>
                    </div>
                  </div>
                  <Button
                    className="login-btn"
                    type="button"
                    onClick={() =>
                      navigate("/signup", { state: { type: selected } })
                    }>
                    Get Started
                  </Button>
                  
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}

export default ChooseProfile;
