import React, { useState } from "react";
import Header from "../components/Header";
import Header_Emp from '../components/Employer/Header_Emp'
import Header_JS from '../components/Job_Seeker/Header_JS'
import { Container } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import loginimg from "../Assets/Images/image.png";
import logologin from "../Assets/Images/Purple logo [large] 1.png";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { BASE_URL, CHANGE_PASSWORD } from "../API";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { useSelector } from "react-redux";

function ChangePassword() {
  let token = localStorage.getItem('token')
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [showPassword3, setShowPassword3] = useState(false);

  const loginData = useSelector((state) => state.data.loginData);
  if(token){
    navigate(loginData.type == 1 ? '/jobseeker/home' : '/employer/home')
}

  const logoutHandler = () => {
    localStorage.removeItem('token')
    toast.success('Logged out Sucessfully')
    navigate('/login')
  }

  const submitHandler = async (data) => {
    if (data.new_password != data.confirm_password) {
      toast.error("Passwords do not match. Please ensure both fields are identical.");
      return;
    }
    setIsLoading(true)
    const formData = new FormData();
    formData.append("current_password", data.current_password)
    formData.append("new_password", data.new_password)
    formData.append("language", "ENGLISH")

    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
    try {

      const response = await axios.post(BASE_URL + CHANGE_PASSWORD, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        // if (loginData.type === 1) {
        //   navigate('/jobseeker/home');
        // } else {
        //   navigate('/employer/home')
        // }
        logoutHandler();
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
      {loginData.type === 1 ? <Header_JS /> : <Header_Emp />}
      {/* <Header /> */}
      <section className="comm_layout change_password_page">
        <h2 className="page_heading">change password</h2>
        <div className="container">
          <div className="comm_page_box_wrapper">
            <Form onSubmit={handleSubmit(submitHandler)}>
              <Row>
                <Col md={12}>
                  <Form.Group controlId="formGridPassword" className="comn-class-inputs">
                    <Form.Label>Current Password</Form.Label>
                    <div className="upper-min-pass">
                      <Form.Control type={showPassword1 ? 'password' : 'text'} placeholder="Enter current password" {...register('current_password', {
                        required: 'This field is required',
                      })} />
                      <Button
                        variant="link"
                        className="position-absolute"

                        onClick={() => setShowPassword1(!showPassword1)}
                      >
                        {showPassword1 ? <FaEyeSlash /> : <FaEye />}
                      </Button>
                    </div>
                    {errors?.current_password?.message && <span className='error'>{errors.current_password.message}</span>}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                    <Form.Label>New Password</Form.Label>
                    <div className="upper-min-pass">
                      <Form.Control type={showPassword2 ? 'password' : 'text'} placeholder="Enter your password" {...register('new_password', {
                        required: 'This field is required',
                        pattern: {
                          // value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/,
                          value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*(\d|[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])).{8,}$/,
                          message: 'Note: Combination of a minimum of 8 characters including uppercase letters, lowercase letters, and at least one number or symbol',
                        }
                      })} />
                      <Button
                        variant="link"
                        className="position-absolute"

                        onClick={() => setShowPassword2(!showPassword2)}
                      >
                        {showPassword2 ? <FaEyeSlash /> : <FaEye />}
                      </Button>
                    </div>
                    {errors?.new_password?.message && <span className='error'>{errors.new_password.message}</span>}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                    <Form.Label>Confirm Password</Form.Label>
                    <div className="upper-min-pass">
                      <Form.Control type={showPassword3 ? 'password' : 'text'} placeholder="Enter your password" {...register('confirm_password', {
                        required: 'This field is required',
                        // pattern: {
                        //     value:  /^(?=.*[A-Z])(?=.*[a-z])(?=.*(\d|[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])).{8,}$/,
                        //     message: 'Password must contain 8 characters, including uppercase, lowercase, and at least one number or symbol',
                        // }
                      })} />
                      <Button
                        variant="link"
                        className="position-absolute"

                        onClick={() => setShowPassword3(!showPassword3)}
                      >
                        {showPassword3 ? <FaEyeSlash /> : <FaEye />}
                      </Button>
                    </div>
                    {errors?.confirm_password?.message && <span className='error'>{errors.confirm_password  .message}</span>}
                    {/* {errors.confirm_password && <span className='error'>This field is required</span>} */}

                  </Form.Group>
                </Col>
              </Row>
              <div className="d-flex justify-content-center cm_form_btn">
                <Button className="main_btn" type="submit">
                  Change Password
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </section >
      <Footer />
    </>
  );
}

export default ChangePassword;
