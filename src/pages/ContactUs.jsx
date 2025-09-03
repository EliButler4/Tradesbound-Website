import React, { useState, useEffect } from "react";
import Header_Emp from '../components/Employer/Header_Emp'
import Header_JS from '../components/Job_Seeker/Header_JS'
import Loader from "../components/Loader";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { BASE_URL,  CONTACT_US } from "../API";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";

function ContactUs() {
  let token = localStorage.getItem('token')
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const loginData = useSelector((state) => state.data.loginData);

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const { control, register, handleSubmit, formState: { errors }, getValues,reset, setValue, trigger, clearErrors, } = useForm()

  const submitHandler = async (data) => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(BASE_URL + CONTACT_US, data, { headers: headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        reset();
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
      <section className="comm_layout change_password_page">
        <h3 className="page_heading">Contact Us</h3>
        <div className="container">
          <div className="comm_page_box_wrapper">
            <Form onSubmit={handleSubmit(submitHandler)}>
              <Row>
                <Col md={6}>
                  <Form.Group className="cst_input_formGroup">
                    <Form.Label className="label-clas-comon">First Name</Form.Label>
                    <Form.Control
                      type="text" className="input-comn-cls" placeholder="Enter First Name"
                      {...register("first_name", {
                        required: 'This field is required',
                        maxLength: {
                          value: 50,
                          message: "Value cannot exceed 50 characters",
                        },
                        minLength: {
                          value: 3,
                          message:
                            "Value must be at least 3 characters long",
                        },
                      })}
                    />
                    {errors.first_name && (<span className="error">{errors.first_name.message}</span>)}
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="cst_input_formGroup">
                    <Form.Label className="label-clas-comon">Last Name</Form.Label>
                    <Form.Control
                      type="text" className="input-comn-cls" placeholder="Enter Last Name"
                      {...register("last_name", {
                        required: 'This field is required',
                        maxLength: {
                          value: 50,
                          message: "Value cannot exceed 50 characters",
                        },
                        minLength: {
                          value: 3,
                          message:
                            "Value must be at least 3 characters long",
                        },
                      })}
                    />
                    {errors.last_name && (<span className="error">{errors.last_name.message}</span>)}
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="comn-class-inputs">
                    <Form.Label className="label-clas-comon">Email</Form.Label>
                    <Form.Control
                      type="email" placeholder="Enter your email" {...register("email", {
                        required: "This field is required",
                        pattern: {
                          value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                          message: 'Invalid email address'
                        }
                      })}
                    />
                    {errors.email && (<span className="error">{errors.email.message}</span>)}
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="cst_input_formGroup">
                    <Form.Label className="label-clas-comon">
                      Phone number
                    </Form.Label>
                    <Form.Control type="number" className="input-comn-cls" placeholder="Enter phone number" {...register('phone_number')}
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="cst_input_formGroup">
                    <Form.Label className="label-clas-comon">
                      Message
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      className="input-comn-cls"
                      placeholder={"Enter Message"}
                      style={{ height: "189px", resize: "none" }}
                      {...register("message", {
                        required: 'This field is required',
                        maxLength: {
                          value: 50,
                          message: "Value cannot exceed 50 characters",
                        },
                        minLength: {
                          value: 10,
                          message:
                            "Value must be at least 10 characters long",
                        },
                      })}
                    />
                    {errors.message && <span className='error'>{errors.message.message}</span>}
                  </Form.Group>
                </Col>
              </Row>
              <div className="d-flex justify-content-center cm_form_btn">
                <Button className="main_btn" type="submit">
                  Submit
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default ContactUs;
