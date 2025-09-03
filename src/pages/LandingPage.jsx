import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import overimg from "../Assets/Images/Rectangle 1243.png";
import man from "../Assets/Images/PngItem_5137656 1.png";
import bannerimg from "../Assets/Images/banner (2).png";
import imgcard from "../Assets/Images/image (1).png";
import imgcard1 from "../Assets/Images/imagedf.png";
import { MdOutlineAccessTime } from "react-icons/md";
import { PiUsersThree } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";
import Accordion from "react-bootstrap/Accordion";
import sitelogo from "../Assets/Images/logo_new.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BASE_URL, BASE_URL_IMAGE, GET_FAQS, GET_HOME_CONTENT } from "../API";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { useSelector } from "react-redux";
function LandingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [FaqList, setFaqList] = useState();
  const [homeContentList, sethomeContentList] = useState();

  const loginData = useSelector((state) => state.data.loginData);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (token) {
    if(loginData?.is_first_login == 1) {
      navigate(loginData.type == 1 ? '/jobseeker/home' : '/employer/home')
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    getFaqs();
    getHomeContent();
  }, []);
  const getValueByKey = (key) => {
    const foundObject = homeContentList?.find((item) => item.key === key);
    return foundObject ? foundObject.key_value : null;
  };
  const bannerMainStartText = getValueByKey("banner_main_text")?.split(" ");
  const bannerMainEndText = getValueByKey("banner_main_text")?.split(" ");
  const kickStartText = getValueByKey("kickstart_heading")?.split(" ");
  const kickEndText = getValueByKey("kickstart_heading")?.split(" ");

  const getFaqs = async () => {
    setIsLoading(true);
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_FAQS, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        setFaqList(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        setFaqList(response.data.data);
        toast.error(response.data.error);
      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description || "An error occurred";
          toast.error(errorMessage);
        } else {
          toast.error("An error occurred");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getHomeContent = async () => {
    setIsLoading(true);
    try {
      const headers = {
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_HOME_CONTENT, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        sethomeContentList(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        sethomeContentList(response.data.data);
        toast.error(response.data.error);
      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description || "An error occurred";
          toast.error(errorMessage);
        } else {
          toast.error("An error occurred");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Loader isLoading={isLoading} />
      <div className="head-hoe-page">
        <div className="container">
          <div className="inner-wrap-home d-flex">
            <h2 className="loo-clas-head" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Logo</h2>
            <div className="btn-home-head">
              <Button
                className="buttn-comn-home-page thick-btn"
                onClick={() => navigate("/login")}>
                Sign In
              </Button>
              <Button
                className="buttn-comn-home-page"
                onClick={() => navigate("/choose-profile")}>
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section className="first-banner ">
        <div className="inner-banne-marg main-cont-fluid">
          <div className="row g-md-0">
            <div className="col-lg-5 ">
              <div className="inner-text-main-banner">
                <h1>
                  {bannerMainStartText?.slice(0, 5).join(" ")}{" "}
                  <span> {bannerMainEndText?.slice(5).join(" ")}</span>
                </h1>
                <p>{getValueByKey("banner_short_description")}</p>
                <Button
                  className="buttn-comn-home-page back-blue m-0"
                  onClick={() => navigate("/choose-profile")}>
                  Create Your Profile
                </Button>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="inner-banner-img ">
                <figure>
                  <img src={BASE_URL_IMAGE + getValueByKey("banner_image") || bannerimg} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="over-view comn-padd-amin-home">
        <div className="container">
          <div className="row row-gap-4">
            <div className="col-lg-6">
              <figure className="over-view-img">
                <img src={overimg} alt="" />
              </figure>
            </div>
            <div className="col-lg-6">
              <div className="inner-overvie-text ">
                <h3>Overview</h3>
                <p className="text-plateform-short">
                  {getValueByKey("overview_para_1")}
                </p>
                <p className="text-plateform-short">
                  {getValueByKey("overview_para_2")}
                </p>

                <Button
                  className="buttn-comn-home-page"
                  onClick={() => navigate("/choose-profile")}>
                  {" "}
                  Join Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="career-start">
        <div className="container">
          <h2 className="head-main-jumb">Jumpstart your career today</h2>
          <div className="row">
            <div className="col-lg-4">
              <div className="wrapper-main-card-carrer">
                <div className="upper-icon-carrer">
                  <IoSearchOutline />
                </div>                 
                  <h3>{getValueByKey("jumpstart_heading1")}</h3>
                <p>
                 {getValueByKey("jumpstart_para1")}
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="wrapper-main-card-carrer">
                <div className="upper-icon-carrer">
                  <PiUsersThree />
                </div>
                <h3>{getValueByKey("jumpstart_heading2")}</h3>
                <p>
                {getValueByKey("jumpstart_para2")}
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="wrapper-main-card-carrer">
                <div className="upper-icon-carrer">
                  <MdOutlineAccessTime />
                </div>
                <h3>{getValueByKey("jumpstart_heading3")}</h3>
                <p>
                {getValueByKey("jumpstart_para3")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="job-seeker  comn-padd-amin-home">
        <div className="container">
          <div className="inner-card-seeker">
            <div className="row row-gap-5">
              <div className="col-md-6">
                <div className="inner-first-card-seeker pe-md-3 text-center ">
                  <figure>
                    <img src={imgcard1} alt="" />
                  </figure>
                  <h3>Join as a job seeker</h3>
                  <p>
                    {" "}
                    Mauris sollicitudin eu felis congue ultricies. Praesent
                    tempor ligula urna, non consectetur mauris consectetur nec.
                    Curabitur dictum elementum quam, accumsan aliquet mi
                    imperdiet a.
                  </p>
                  <Button
                    className="buttn-comn-home-page back-blue"
                    onClick={() => navigate("/signup", { state: { type: 1 } })}>
                    {" "}
                    Create Your Profile
                  </Button>
                </div>
              </div>
              <div className="col-md-6">
                <div className="inner-first-card-seeker ps-md-3 text-center">
                  <figure>
                    <img src={imgcard} alt="" />
                  </figure>
                  <h3>Join as a business provider</h3>
                  <p>
                    {" "}
                    Mauris sollicitudin eu felis congue ultricies. Praesent
                    tempor ligula urna, non consectetur mauris consectetur nec.
                    Curabitur dictum elementum quam, accumsan aliquet mi
                    imperdiet a.
                  </p>
                  <Button
                    className="buttn-comn-home-page back-blue"
                    onClick={() => navigate("/signup", { state: { type: 2 } })}>
                    Create Your Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="over-view plateform-main">
        <div className="container">
          <div className="row row-gap-4">
            <div className="col-lg-6">
              <figure className="over-view-img">
                <img src={man} alt="" />
              </figure>
            </div>
            <div className="col-lg-6">
              <div className="inner-overvie-text ">
                <h3>
                  {kickStartText?.slice(0, 5).join(" ")} <span> {kickEndText?.slice(5).join(" ")}</span>
                </h3>

                <p className="text-plateform-short">
                  {getValueByKey("kickstart_content")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="faq-main comn-padd-amin-home">
        <div className="container">
          <h2 className="faq-head-main">Frequently Asked Questions</h2>

          <Accordion defaultActiveKey="0">
            {FaqList && FaqList.length > 0 ? (
              FaqList.map((item, key) => (
                <Accordion.Item eventKey={String(key)} key={key}>
                  <Accordion.Header>{item.question}</Accordion.Header>
                  <Accordion.Body>
                    <p>{item.answer}</p>
                  </Accordion.Body>
                </Accordion.Item>
              ))
            ) : (
              <></>
            )}
          </Accordion>
        </div>
      </section>
      <div className="footer">
        <div className="footer_upper_sec">
          <div className="container">
            <figure className="footer_logo"
              onClick={() => {
                window.scrollTo(0, 0)
                getFaqs();
                getHomeContent();
              }}
              style={{ cursor: 'pointer' }}>
              <img src={sitelogo} alt="" />
            </figure>
            <p className="footer_discrp mb-0">
              {getValueByKey("description")}
            </p>
            {/* <ul className="d-flex footer_links_ul">
            <li>
              <Link to="/home" className="footer_link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/connections" className="footer_link">
                My Connections
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="footer_link">
                Jobs
              </Link>
            </li>
            <li>
              <Link to="/messages" className="footer_link">
                Messages
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer_link">
                Contact Us
              </Link>
            </li>
          </ul> */}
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
    </>
  );
}

export default LandingPage;
