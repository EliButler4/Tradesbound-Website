import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import loginimg from '../Assets/Images/image.png'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import Loader from '../components/Loader';
import { toast } from 'react-toastify'
import { BASE_URL, FORGOT_PASSWORD } from '../API';
import { useSelector } from 'react-redux';

function ForgetPassword() {

  const { register, handleSubmit, formState: { errors }, setValue,reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const loginData = useSelector((state) => state.data.loginData);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  if(token){
    navigate(loginData.type == 1 ? '/jobseeker/home' : '/employer/home')
}


  const submitHandler = async (data) => {
    setIsLoading(true);
    // return
    try {
      const response = await axios.post(BASE_URL + FORGOT_PASSWORD, data);
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        reset();
      }
      else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error[0])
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


  return (
    <>
      <Loader isLoading={isLoading} />
      <section className="login-section">
        <div className="container">
          {/* <Header /> */}
          <Row className='row-min-h'>
            <Col lg={6} className="dnone-mobile">
              <div className="upper-fig-main-login">

                <figure className='login-img-main'>
                  <img src={loginimg} alt="" />
                </figure>
              </div>
            </Col>
            <Col lg={6}>
              <div className="inner-login-mian">
                <div className="loginupper-right">
                  <h2>Forgot Password</h2>
                  <p className='forg-pass-text'>Enter your email address and we will send you the link on your email address you can reset your password there.</p>
                  <Form onSubmit={handleSubmit(submitHandler)}>
                    <Row>
                      <Col md={12} >
                        <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                          <Form.Label>Email Address*</Form.Label>
                          <Form.Control type="email" placeholder="Enter Your Email Address" {...register('email', {
                            required: "This field is required",
                            pattern: {
                              value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                              message: 'Invalid email address'
                            }
                          })}
                          />
                          {errors.email && <span className='error'>{errors.email.message}</span>}
                        </Form.Group>
                      </Col>
                    </Row>
                    <Button className='login-btn' type="submit">
                      Next
                    </Button>
                  </Form>
                  <div className="new-job-seker">
                                    <p>Already have an account? <Link to="/login"> Sign in</Link></p>
                                </div>


                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </>
  )
}

export default ForgetPassword