import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Form from 'react-bootstrap/Form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import loginimg from '../Assets/Images/image.png'
import logologin from '../Assets/Images/Purple logo [large] 1.png'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify'
import { BASE_URL, RESET_PASSWORD } from '../API';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Header from '../components/Header'
import Loader from '../components/Loader';

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation()
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const token = localStorage.getItem("token");
  if(token){
    navigate('/employer/home')
}


  const submitHandler = async (data) => {
   
    if (data.password != data.confirm_password) {
      toast.error("Passwords do not match. Please ensure both fields are identical.");
      return;
    }
    const searchParams = new URLSearchParams(location.search);
    let token = searchParams.get('token');
    if (!token) {
      toast.error("There is no valid token.");
      return
    }
    data.token = token
    setIsLoading(true)
    try {
      const response = await axios.post(BASE_URL + RESET_PASSWORD, data);
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        navigate('/login')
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
  return (
    <>
      <Loader isLoading={isLoading} />
      <section className="login-section">
        <div className="container">
          {/* <Header /> */}
          <Row className='row-min-h'>
            <Col lg={6}>
              <div className="upper-fig-main-login">

                <figure className='login-img-main'>
                  <img src={loginimg} alt="" />
                </figure>
              </div>
            </Col>
            <Col lg={6}>
              <div className="inner-login-mian">
                <div className="loginupper-right">
                  <h2 className="page_heading creat-pass mb-4">Create New Password</h2>
                  <Form onSubmit={handleSubmit(submitHandler)}>
                    <Row>
                      <Col md={12}>
                        <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                          <Form.Label>New Password</Form.Label>
                          <div className="upper-min-pass">
                            <Form.Control type={showPassword1 ? 'text' : 'password'} placeholder="Enter your password" {...register('password', {
                              required: "This field is required",
                              pattern: {
                                // value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/,
                                value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*(\d|[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])).{8,}$/,
                                message: 'Note: Combination of a minimum of 8 characters including uppercase letters, lowercase letters, and at least one number or symbol',
                              }
                            })} />
                            <Button
                              variant="link"
                              className="position-absolute"

                              onClick={() => setShowPassword1(!showPassword1)}
                            >
                              {showPassword1 ? <FaEyeSlash /> : <FaEye />}
                            </Button>
                          </div>
                          {errors?.password?.message && <span className='error'>{errors.password.message}</span>}
                          {/* {errors?.password?.message ? (<span className='error'>{errors.password.message}</span>) : (
                                                    <Form.Text className="text-muted error">
                                                        Note: Combination of a minimum of 8 characters including uppercase letters, lowercase letters, and at least one number or symbol
                                                    </Form.Text>
                                                )} */}

                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                          <Form.Label>Confirm Password</Form.Label>
                          <div className="upper-min-pass">
                            <Form.Control type={showPassword2 ? 'text' : 'password'} placeholder="Enter your password" {...register('confirm_password', {
                              required: true,
                              // pattern: {
                              //     value:  /^(?=.*[A-Z])(?=.*[a-z])(?=.*(\d|[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])).{8,}$/,
                              //     message: 'Password must contain 8 characters, including uppercase, lowercase, and at least one number or symbol',
                              // }
                            })} />
                            <Button
                              variant="link"
                              className="position-absolute"

                              onClick={() => setShowPassword2(!showPassword2)}
                            >
                              {showPassword2 ? <FaEyeSlash /> : <FaEye />}
                            </Button>
                          </div>
                          {/* {errors.confirm_password && <span className='error'>This field is required</span>} */}
                          {errors.confirm_password && <span className='error'>{errors.confirm_password.type === 'required' ? 'This field is required' : errors.confirm_password.message}</span>}

                        </Form.Group>
                      </Col>
                    </Row>
                    <Button className='login-btn' type="submit">
                      Submit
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

export default ResetPassword
