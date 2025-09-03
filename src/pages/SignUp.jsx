import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import loginimg from '../Assets/Images/image.png'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify'
import { BASE_URL, SIGNUP } from '../API';
import Loader from '../components/Loader';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { IoMdArrowRoundBack } from "react-icons/io";
import { useSelector } from 'react-redux';

function SignUp() {
    const navigate = useNavigate()
    const location = useLocation()
    const type = location?.state?.type
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { register, handleSubmit, formState: { errors }, setValue } = useForm();

    const loginData = useSelector((state) => state.data.loginData);
    const token = localStorage.getItem("token");
    if(token){
      navigate(loginData.type == 1 ? '/jobseeker/home' : '/employer/home')
  }

    useEffect(() => {

    }, [])

    const submitHandler = async (data) => {
        data.type = type
        setIsLoading(true);
        try {
            const response = await axios.post(BASE_URL + SIGNUP, data);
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
    return (<>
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
                        </div></Col>
                    <Col lg={6}>
                        <div className="inner-login-mian">
                            <div className="loginupper-right">

                                <h2>Register</h2>
                                <p className='forg-pass-text'>Register Now And Connect With Peoples</p>
                                <Form onSubmit={handleSubmit(submitHandler)}>
                                    <Row>
                                        <Col md={12} >
                                            <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                                                <Form.Label>{type === 1 ? 'Email Address' : 'Company Email'}</Form.Label>
                                                <Form.Control type="email" placeholder={type === 1 ? "Enter Your Email Address" : "Enter Company Email"} {...register('email', {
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
                                        <Col md={12}>
                                            <Form.Group controlId="formBasicEmail" className='comn-class-inputs'>
                                                <Form.Label>Username</Form.Label>
                                                <Form.Control type="text" placeholder="Enter Your Username" {...register('username', {
                                                    required: "This field is required",
                                                    minLength: {
                                                        value: 3,
                                                        message:
                                                            "Value must be at least 3 characters long",
                                                    },
                                                    maxLength: {
                                                        value: 30,
                                                        message: "Value cannot exceed 30 characters",
                                                    },
                                                    pattern: {
                                                        value: /^[A-Za-z\s]+$/,
                                                        message: 'Value should only contain letters and spaces',
                                                    },
                                                    pattern: {
                                                        value: /^(?!\s)(?!.*\s$).+$/,
                                                        message: "Value cannot start or end with spaces",
                                                    },
                                                })}
                                                />
                                                {errors.username && <span className='error'>{errors.username.message}</span>}
                                            </Form.Group>
                                        </Col>
                                        <Col md={12}>
                                            <Form.Group controlId="formGridPassword" className='comn-class-inputs'>
                                                <Form.Label>Password</Form.Label>
                                                <div className="upper-min-pass">
                                                    <Form.Control type={showPassword ? 'text' : 'password'} placeholder="Enter your password" {...register('password', {
                                                        required: 'This field is required',
                                                        pattern: {
                                                            // value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/,
                                                            value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*(\d|[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])).{8,}$/,
                                                            message: 'Password must be at least 8 characters long and include uppercase and lowercase letters, plus one number or symbol.',
                                                        }
                                                    })} />
                                                    <Button
                                                        variant="link"
                                                        className="position-absolute"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                    >
                                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                                    </Button>
                                                </div>
                                                {errors.password && <span className='error'>{errors.password.message}</span>}
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Button className='login-btn' type="submit">
                                        Register
                                    </Button>
                                </Form>
                                <div className="new-job-seker">
                                    <p>Already have an account? <Link to="/login"> Sign in</Link></p>
                                </div>
                                <div className="new-job-seker">
                    <Link to="/choose-profile">
                      
                      <IoMdArrowRoundBack />
                      Choose Profile
                    </Link>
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

export default SignUp