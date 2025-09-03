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
import { BASE_URL, LOGIN, UPDATE_FCM_TOKEN } from '../API';
import Loader from '../components/Loader'
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { setLoginData } from '../store/actions/Data';
import { IoMdArrowRoundBack } from "react-icons/io";
import { generateToken, messaging } from '../notification/firebase';
import { isSupported, onMessage } from 'firebase/messaging';

function Login() {
    let token = localStorage.getItem('token')
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch()
    const loginData = useSelector((state) => state.data.loginData);
    const [showPassword, setShowPassword] = useState(false);
    const { register, handleSubmit, formState: { errors }, setValue } = useForm();
    const [rememberMe, setRememberMe] = useState(false);
    const query = new URLSearchParams(location.search);
    const status = query.get('msg_type');

  
    useEffect(() => {
        if (status == 'success') {
            toast.success('Email verified successfully.')
            navigate('/login')

        } else if (status == 'error') {
            toast.success('Invalid verification link.')
            navigate('/login')
        }
        else if (status == 'already_verified') { 
            toast.success('Email already verified.')
            navigate('/login')
        }
    }, [query]);

    useEffect(() => {
        if (token) {
            if (loginData.is_first_login === 0) {

            }
            else {
                if (loginData.type === 1) {
                    navigate('/jobseeker/home')
                }
                else {
                    navigate('/employer/home')
                }
            }
        }
        const storedEmail = localStorage.getItem("email");
        const storedPassword = localStorage.getItem("password");
        setValue('email', storedEmail);
        setValue('password', storedPassword);
    }, [])


    const initializeFCM = async () => {
        try {
            const messagingSupported = await isSupported();
            if (!messagingSupported) {
                console.warn('Firebase Cloud Messaging is not supported in this browser.');
                return;
            }

            const fcm_token = await generateToken();
            let token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };
            const response = await axios.post(BASE_URL + UPDATE_FCM_TOKEN, { 'fcm_token': fcm_token }, { headers });
        } catch (error) {
            console.error("Firebase initialization error:", error);
        }
    };


    const submitHandler = async (data) => {
        setIsLoading(true)
        try {
            const response = await axios.post(BASE_URL + LOGIN, data);
            if (response.data.code === 200 && response.data.status === true) {
                toast.success(response.data.message)
                dispatch(setLoginData(response.data.data));
                localStorage.setItem("email", data.email);
                localStorage.setItem("password", data.password);
                localStorage.setItem("token", response.data.token);
                await initializeFCM();
                if (response.data.data.is_first_login === 0) {
                    if (response.data.data.type === 1) {
                        navigate('/jobseeker/profile-setup', { state: { data: response.data.data } })
                    }
                    else {
                        navigate('/employer/profile-setup', { state: { data: response.data.data } })
                    }
                }
                else {
                    if (response.data.data.type === 1) {
                        navigate('/jobseeker/home')
                    }
                    else {
                        navigate('/employer/home')
                    }
                }

            }
            else if (response.data.code === 403 && response.data.status === false) {
                toast.warning(response.data.error)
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
                <div className="new-job-seker">

                    <Link className="back-home" to="/"> <IoMdArrowRoundBack />
                        Back to home</Link>
                </div>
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

                                    <h2>Log in</h2>
                                    <p className='forg-pass-text'>Login to your Account</p>
                                    <Form onSubmit={handleSubmit(submitHandler)}>
                                        <Row>
                                            <Col md={12} >
                                                <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                                                    <Form.Label>Email Address</Form.Label>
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
                                            <Col md={12}>
                                                <Form.Group controlId="formGridPassword" className='comn-class-inputs'>
                                                    <Form.Label>Password</Form.Label>
                                                    <div className="upper-min-pass">
                                                        <Form.Control type={showPassword ? 'password' : 'text'} placeholder="Enter Your Password" {...register('password', {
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
                                        <div className="upper-main-forgot-pass d-flex">
                                            {/* <Form.Group className="" id="formGridCheckbox">
                                                <Form.Check type="checkbox" label="Remember Me"
                                                    onClick={() => setRememberMe(!rememberMe)} checked={rememberMe} />
                                            </Form.Group> */}

                                            <div className="">
                                                <Form.Group className="custom-checkbox">
                                                    <Form.Check type="checkbox" label="Remember Me" id="checkbox1"
                                                        onClick={() => setRememberMe(!rememberMe)} checked={rememberMe} />
                                                </Form.Group>
                                            </div>



                                            <Link className='forgot-link' to={'/forgotpassword'}>Forgot Password?</Link>
                                        </div>
                                        <Button className='login-btn' type="submit">
                                            Login
                                        </Button>
                                    </Form>
                                    <div className="new-job-seker">
                                        <p>New Job Seeker/ Employer? <Link to="/choose-profile">Signup</Link></p>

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

export default Login