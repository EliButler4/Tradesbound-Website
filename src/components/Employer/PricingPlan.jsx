import React, { useEffect, useState } from "react";
import Header_Emp from './Header_Emp'
import Button from "react-bootstrap/Button";
import Footer from "../Footer";
import { FaCheckCircle } from "react-icons/fa";
import { BASE_URL, CANCEL_SUBSCRIPTION, GET_PLANS } from "../../API";
import { toast } from "react-toastify";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Col, Modal, Row } from 'react-bootstrap';
import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

function PricingPlan() {
  const [isLoading, setIsLoading] = useState(false)
  const [plansData, setPlanData] = useState([]);
  let token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const location = useLocation();
  const paymentStatus = location.state?.data;

  const handleClose = () => {
    setShow(false);
  };

  const handleClose2 = () => {
    setShow2(false);
  };

  useEffect(() => {
    getPlans();

    if (paymentStatus == 1) {
      setShow(true);
    }
    else if (paymentStatus == 0) {
      console.log("here in faild paymentStatus");
    }
  }, [])

  const getPlans = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_PLANS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setPlanData(response.data.data);
      }
      else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error)
      }
    }
    catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage = error.response.data.error_description || "An error occurred";
          toast.error(errorMessage);
        } else {
          toast.error("An error occurred");
        }
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpgrade = async (plan) => {
    navigate('/subscription-checkout', {
      state: { data: plan }
    })
  };

  const cancelSubscriptionHandle = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.post(BASE_URL + CANCEL_SUBSCRIPTION, null, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response?.data?.message)
        getPlans();
      }
      else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error)
      }
    }
    catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage = error.response.data.error_description || "An error occurred";
          toast.error(errorMessage);
        } else {
          toast.error("An error occurred");
        }
      }
    } finally {
      setShow2(false);
      setIsLoading(false)
    }
  }

  return (
    <>
      <Header_Emp />
      <section className="comm_layout change_password_page">
        <div className="container">
          <div className="top_page_heading_wrapper">
            <h3 className="page_heading">Pricing plan</h3>
            <p className="page_sub_heading text-center">
              {/* Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s. */}
            </p>
          </div>
       
          <Row className="cst_subs_plans_row">
          {
            plansData.length > 0 &&
            plansData?.map((plan, index) => {
              return (

                <Col md={6} key={index}>
                <div className="cst_price_box" width="100%" key={index}>
                  <div className="top_box" >
                    <h3 className="head" >${plan?.amount}</h3>
                    <p className="discrp">
                      {plan?.interval?.interval == 'month' ? 'monthly' : plan?.interval?.interval == 'year' ? 'yearly' : plan?.interval?.interval == 'week' ? 'weekly' : ''}
                      {' '}
                      subscription
                    </p>
                  </div>
                  <div className="list_box">
                    <h4 className="head">Extra benefits :</h4>
                    <ul>

                      {
                        plan?.description?.split(',')?.map((feature, index) => (
                          <li key={index}>
                            <FaCheckCircle />
                            {feature}
                          </li>
                        ))
                      }

                    </ul>
                    <div className="text-center block">
                      {plan?.is_purchased == false &&
                        <Button className="d-inline-block main_btn" onClick={() => handleUpgrade(plan)}>
                          Purchase plan
                        </Button>
                      }

                      {
                        plan?.is_purchased == true &&
                        <div>
                          <Button className="d-inline-block main_btn mb-5" disabled>
                            Current plan
                          </Button><br></br>
                          <p onClick={() => setShow2(true)} className="canel_subs_btn" style={{ cursor: 'pointer' }}>
                            Cancel Subscription
                          </p>
                        </div>
                      }
                    </div>
                  </div>
                </div>
                </Col>
              )
            })
          }
          </Row>
        </div>
      </section>
      <Footer />

      <Modal show={show} onHide={handleClose} centered className='comm_modal congrats_modal'>
        <Modal.Body>
          <div className="inner_content">

            <div className="modal_top_icon">
              <FaCheck />
            </div>

            <h5 className="heading">Congratulations!</h5>
            <p className="discrp">Yeah!, you got the 'Premium Subscription'</p>


            <div className="d-flex modal_two_btn">
              <div className='d-flex align-items-center justify-content-center'>
                <Button
                  className="main_btn"
                  onClick={() => navigate('/employer/create-job')}
                >
                  create Job post</Button>
              </div>
              <div className='d-flex align-items-center justify-content-center '>
                <Button
                  className="main_btn seconday_btn btn-primary"
                  onClick={() => setShow(false)}
                >
                  skip for now</Button>
              </div>
            </div>



          </div>
        </Modal.Body>
      </Modal>

      <Modal show={show2} onHide={handleClose2} centered className='comm_modal delete_modal'>
        <Modal.Body>
          <div className="inner_content">

            <div className="modal_top_icon">
              <RxCross2 color="red" style={{ cursor: 'pointer' }} />
            </div>

            <h5 className="heading">Cancel Subscription!</h5>
            <p className="discrp">Do you really want to cancel your current subscription ?</p>


            <div className="d-flex modal_two_btn">
              <div className='d-flex align-items-center justify-content-center'>
                <Button
                  className="main_btn"
                  onClick={() => setShow2(false)}
                >
                  No</Button>
              </div>
              <div className='d-flex align-items-center justify-content-center '>
                <Button
                  className="main_btn seconday_btn btn-primary"
                  onClick={() => cancelSubscriptionHandle()}
                >
                  Yes</Button>
              </div>
            </div>



          </div>
        </Modal.Body>
      </Modal>
    </>

  );
}

export default PricingPlan;
