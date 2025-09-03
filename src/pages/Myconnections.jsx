import React, { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import Header from "../components/Header";
import Header_Emp from '../components/Employer/Header_Emp'
import Header_JS from '../components/Job_Seeker/Header_JS'
import pofilelogo from "../Assets/Images/profile-logo.png";
import likeamin from "../Assets/Images/Frame (8).svg";
import share from "../Assets/Images/Vector (5).png";
import comment from "../Assets/Images/Frame (9).svg";
import postimg from "../Assets/Images/Placeholder image.png";
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import { PiUsersFill } from "react-icons/pi";
import { FaUser } from "react-icons/fa6";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import card_img from "../Assets/Images/image_cs.png";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

function Myconnections() {
  let token = localStorage.getItem('token')
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const loginData = useSelector((state) => state.data.loginData);
  return (
    <>
      <Loader isLoading={isLoading} />
      {loginData.type === 1 ? <Header_JS /> : <Header_Emp />}
      <div className="container mt-5">
        <div className="row row-gap-3">
          <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box  padd-custm-main pt-3 p-0">
                <div className="profile-img">
                  <h3 className="padd-comn total-conec">
                    total Connections <span>(40)</span>
                  </h3>

                  <div className="connection-left  border-b">
                    <div className="inner-connec d-flex">
                      <div className="connec-main-icon d-flex">
                        <FaUser />
                        <p>Connections</p>
                      </div>
                      <h6>25</h6>
                    </div>
                  </div>

                  <div className="connection-left mb-4">
                    <div className="inner-connec d-flex">
                      <div className="connec-main-icon d-flex">
                        <PiUsersFill />
                        <p>groups</p>
                      </div>
                      <h6>15</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-9">
            <div className="comm_form_border_box connection_tabs_wrap mb-4">
              <nav>
                <div className="nav nav-tabs connection_tabs" id="nav-tab" role="tablist">
                  <button
                    className="nav-link active"
                    id="nav-home-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-home"
                    type="button"
                    role="tab"
                    aria-controls="nav-home"
                    aria-selected="true"
                  >
                    Connections
                  </button>
                  <button
                    className="nav-link"
                    id="nav-profile-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-profile"
                    type="button"
                    role="tab"
                    aria-controls="nav-profile"
                    aria-selected="false"
                  >
                    Groups
                  </button>
                </div>
              </nav>
            </div>

            <div className="comm_form_border_box padd-custm-main">
              <div className="inner-select-amin d-flex">
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example"
                >
                  <option>industry</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </Form.Select>
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example"
                >
                  <option>location</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </Form.Select>
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example"
                >
                  <option>job title</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </Form.Select>
              </div>
            </div>

            <div className="comm_form_border_box padd-custm-main mt-4">
              <div class="tab-content" id="nav-tabContent">
                <div
                  class="tab-pane fade show active"
                  id="nav-home"
                  role="tabpanel"
                  aria-labelledby="nav-home-tab"
                  tabindex="0"
                >
                  <p className="comm_card_top_heading">People you are connected with.</p>
                  <Row className="row comm_card_row">
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">Alvin Martin </h3>
                          <h3 className="designation"> plumber </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
                <div
                  class="tab-pane fade"
                  id="nav-profile"
                  role="tabpanel"
                  aria-labelledby="nav-profile-tab"
                  tabindex="0"
                >
                  <p className="comm_card_top_heading">Groups you are connected with.</p>
                  <Row className="row comm_card_row">
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1 </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>{" "}
                    <Col lg={4} md={6} className="comm_card_col">
                      <div class="card">
                        <img src={card_img} className="card_img" alt="" />
                        <div class="card_content">
                          <h3 className="title">group 1  </h3>
                          <h3 className="designation"> 234 members </h3>
                          <h3 className="location_txt"> California, USA </h3>
                          <p className="discrp">
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry.
                          </p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            type="submit"
                          >
                            message
                          </Button>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Myconnections;
