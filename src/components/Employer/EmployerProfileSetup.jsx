import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Container } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-toastify'
import { BASE_URL, COMPLETE_PROFILE_EMPLOYER, GET_INDUSTRIES_LISTINGS, UPLOAD_FILE } from '../../API';
import Loader from "../Loader";
import { useDropzone } from 'react-dropzone';
import Autocomplete from "react-google-autocomplete";

function EmployerProfileSetup() {
  let token = localStorage.getItem('token')
  const navigate = useNavigate()
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false);
  const [profilePicture, setProfilePicture] = useState();
  const [previewImageUrl, setPreviewImageUrl] = useState(null);
  const [previewCoverImageUrl, setPreviewCoverImageUrl] = useState(null);
  const [coverImage, setCoverImage] = useState();
  const [rememberMe, setRememberMe] = useState(false);
  const [industryList, setIndustryList] = useState();
  const autoCompleteRef = useRef();

  const userData = location?.state?.data
  const inputRef = useRef();
  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
  };
  useEffect(() => {
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      optionss
    );
    autoCompleteRef.current.addListener("place_changed", () => {
      const place = autoCompleteRef.current.getPlace();

      if (place?.geometry) {
        const locationDetails = {
          name: place?.name,
          address: place?.formatted_address,
          latitude: place?.geometry?.location.lat(),
          longitude: place?.geometry?.location.lng(),
          addressComponents: place?.address_components,
        };

        const len = locationDetails?.addressComponents?.length;

        setValue("location", locationDetails?.addressComponents[0]?.long_name);
        clearErrors("location");

      } else {
        console.log("No details available for the selected place.");
      }
    });
  }, [optionss]);
  const { control, register, handleSubmit, formState: { errors }, getValues, setValue, trigger, clearErrors, } = useForm()

  useEffect(() => {
    // setValue('username', userData.username)
    setValue('email', userData?.email)
    getIndustries()
  }, [])

  const onDropProfilePicture = async (acceptedFiles) => {
    if (acceptedFiles.length > 1) {
      toast.error('Only one file can be uploaded.');
      return;
    }

    const file = acceptedFiles[0];
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error('Only JPEG files under 5MB are allowed.');
      return;
    }
    clearErrors('image');
    const imagePreview = URL.createObjectURL(file)
    setPreviewImageUrl(imagePreview)

    const formData = new FormData();
    formData.append('image', file);
    formData.append('type', 'users');

    try {
      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.code === 200) {
        toast.success(response.data.message);
        setProfilePicture(response.data.path);
      } else {
        toast.error(response.data.error);
      }
    } catch (error) {
      toast.error(error.response?.data.error_description || "An error occurred");
    }
  };

  const onDropCoverImage = async (acceptedFiles) => {
    if (acceptedFiles.length > 1) {
      toast.error('Only one file can be uploaded.');
      return;
    }

    const file = acceptedFiles[0];
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error('Only JPEG files under 5MB are allowed.');
      return;
    }
    clearErrors('coverImage');
    const imageUrl = URL.createObjectURL(file)
    setPreviewCoverImageUrl(imageUrl)

    const formData = new FormData();
    formData.append('image', file);
    formData.append('type', 'users');

    try {
      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.code === 200) {
        toast.success(response.data.message);
        setCoverImage(response.data.path);
      } else {
        toast.error(response.data.error);
      }
    } catch (error) {
      toast.error(error.response?.data.error_description || "An error occurred");
    }
  };




  const { getRootProps: getRootPropsProfile, getInputProps: getInputPropsProfile } = useDropzone({
    onDrop: onDropProfilePicture,
  });

  const { getRootProps: getRootPropsCover, getInputProps: getInputPropsCover } = useDropzone({
    onDrop: onDropCoverImage,
  });



  const submitHandler = async (data) => {
    data.image = profilePicture
    data.cover_image = coverImage
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        // 'Content-Type': 'multipart/form-data',
      };
      const response = await axios.post(BASE_URL + COMPLETE_PROFILE_EMPLOYER, data, { headers: headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        navigate('/employer/home')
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

  const getIndustries = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_INDUSTRIES_LISTINGS, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        setIndustryList(response.data.data);

      } else if (response.data.code === 403 && response.data.status === false) {
        setIndustryList(response.data.data);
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
      <section>
        <div className="head-profile">
          <div className="container" style={{cursor: 'pointer'}}>
            <h3>LOGO</h3>
          </div>
        </div>
        <div className="comm_page_layout employer_profile_setup_page">
          <Container>
            <div className="page_top_head">
              <h4 className="page_heading text-left">Setup Your company’s profile</h4>
              <p className="default_text_font">
                Feel free to adjust the details to better match your specific experience and career goals!
              </p>
            </div>
            <Form onSubmit={handleSubmit(submitHandler)} className="comm_form">
              <div className="profile_setup_form_wrap">
                {/* comm_form_border_box start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Basic Details</h4>
                  <p className="default_text_font">
                    Incorporating core identification details and personal
                    information will strengthen your profile, enhancing its
                    credibility and providing a clearer view of your expertise.
                  </p>
                  <Row className="profile_setup_form_row">
                    <Col md={12} className="mb-5">
                      <div className="row">
                        <Col md={2}>
                          <div className='comn-inpt-form mb-0 text-muted-error'>
                            <Form.Group controlId="postalcode">
                              <div {...getRootPropsProfile({ className: 'dropzone' })} style={{ border: '2px dashed #ccc', padding: '20px', borderRadius: '5px', textAlign: 'center' }}>
                                <input {...getInputPropsProfile()} />
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Drag and Drop here <br /> or <br />select files</p>
                                {errors.audio && (
                                  <span className="error">{errors.audio.message}</span>
                                )}
                              </div>

                            </Form.Group>
                          </div>
                        </Col>
                        <Col md={2}>
                          {previewImageUrl && (
                            <div className="setup-img">
                              <img src={previewImageUrl} alt="Preview" style={{ maxWidth: '100%', borderRadius: '5px' }} />
                            </div>
                          )}
                        </Col>

                      </div>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Company Name</Form.Label>
                        <Form.Control
                          type="text" className="input-comn-cls" placeholder="Enter Company Name"
                          {...register("company_name", {
                            required: 'This field is required',
                            // pattern: {
                            //   value: /^\S(.*\S)?$/,
                            //   message: "No blank spaces before or after text",
                            // },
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
                        {errors.company_name && (<span className="error">{errors.company_name.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Industry</Form.Label>
                        <Form.Select
                          {...register("industry", {
                            required: "This field is required",
                          })}>
                          <option value="">Select</option>
                          {industryList && industryList.length > 0 ? (
                            industryList.map((item, key) => (
                              <option value={item.id} >{item.name}</option>
                            ))
                          ) : (
                            <></>
                          )}
                        </Form.Select>
                        {errors.industry && (<span className="error">{errors.industry.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Company’s Size</Form.Label>
                        <Form.Select
                          {...register("company_size", {
                            required: "This field is required",
                          })}>
                          <option value="">Select</option>
                          <option value="small" >Small(1-50)</option>
                          <option value="medium" >Medium(51-200)</option>
                          <option value="large" >Large(201+)</option>

                        </Form.Select>
                        {errors.company_size && (<span className="error">{errors.company_size.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Company Location</Form.Label>
                        {/* <Form.Control
                          type="text" className="input-comn-cls" placeholder="Enter Headquarter’s Location"
                          {...register("headquarter_location", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
                           
                            minLength: {
                              value: 3,
                              message:
                                "Value must be at least 3 characters long",
                            },
                          })}
                          ref={inputRef}   /> */}

                        <Autocomplete type="text" className="input-comn-cls"
                          placeholder="Enter Comapny Location"
                          {...register(
                            `location`,
                            {
                              required: "This field is required",

                              minLength: {
                                value: 3,
                                message:
                                  "Value must be at least 3 characters long",
                              },
                            }
                          )}
                          apiKey={'AIzaSyCLwHtsSWt2rDHfOlVp96YdZLWDTzmyin8'}
                          onPlaceSelected={(place) => {
                            const locationDetails = {
                              name: place.name,
                              address: place.formatted_address,
                              latitude: place.geometry.location.lat(),
                              longitude: place.geometry.location.lng(),
                              addressComponents: place.address_components,
                            };
                            const len = locationDetails?.addressComponents?.length;
                            setValue(`location`, locationDetails.addressComponents[0].long_name)
                            clearErrors(`location`);
                          }}
                          onChange={(event) => {
                            if (event.target.value.length === 0) {
                              setValue(`location`, '')
                            }
                          }}
                        />
                        {errors.location && (<span className="error">{errors.location.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6} >
                      <Form.Group controlId="formBasicPassword" className='comn-class-inputs'>
                        <Form.Label>Company’s Email</Form.Label>
                        <Form.Control type="email" placeholder="email@example.com" {...register('email', {
                          required: "This field is required",
                          pattern: {
                            value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                            message: 'Invalid email address'
                          }
                        })}
                          disabled
                        />
                        {errors.email && <span className='error'>{errors.email.message}</span>}
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <div className="row">
                        <Col md={12} className="mb-5">
                          <Form.Label className="label-clas-comon">
                            Upload cover image
                          </Form.Label>
                          <div className='comn-inpt-form mb-0 text-muted-error'>
                            <Form.Group controlId="postalcode">
                              <div {...getRootPropsCover({ className: 'dropzone drop-main' })} style={{ border: '2px solid #E8F2FF', borderRadius: '5px', textAlign: 'center' }}>
                                <input {...getInputPropsCover()} />
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Drag or drop file or browse</p>
                                {errors.audio && (
                                  <span className="error">{errors.audio.message}</span>
                                )}
                              </div>
                            </Form.Group>
                          </div>
                        </Col>
                        <Col md={12}>
                          {previewCoverImageUrl && (
                            <div className="setup-img cover-setup">
                              <img src={previewCoverImageUrl} alt="Preview" style={{ maxWidth: '100%', borderRadius: '5px' }} />
                            </div>
                          )}
                        </Col>
                      </div>
                    </Col>
                  </Row>
                </div>

                {/* company description start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">company description</h4>
                  <p className="default_text_font">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut porttitor ullamcorper augue eget pellentesque.
                  </p>
                  <Row className="profile_setup_form_row">
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Company Mission
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          className="input-comn-cls"
                          placeholder={"Enter Company Mission"}
                          style={{ height: "189px", resize: "none" }}
                          {...register("company_mission", {
                            required: 'This field is required',
                            // pattern: {
                            //   value: /^[^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+(?:[\s][^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+)*$/,
                            //   message: "Special characters are not allowed and spaces are not allowed at the start or end",
                            // },
                            validate: {
                              noLeadingOrTrailingSpaces: value => {
                                return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                              },
                            },
                            maxLength: {
                              value: 500,
                              message: "Value cannot exceed 500 characters",
                            },
                            minLength: {
                              value: 10,
                              message:
                                "Value must be at least 10 characters long",
                            },
                          })}
                        />
                        {errors.company_mission && <span className='error'>{errors.company_mission.message}</span>}
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Company value
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          className="input-comn-cls"
                          placeholder={"Enter Company value"}
                          style={{ height: "189px", resize: "none" }}
                          {...register("company_value", {
                            required: 'This field is required',
                            // pattern: {
                            //   value: /^[^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+(?:[\s][^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+)*$/,
                            //   message: "Special characters are not allowed and spaces are not allowed at the start or end",
                            // },
                            validate: {
                              noLeadingOrTrailingSpaces: value => {
                                return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                              },
                            },
                            maxLength: {
                              value: 500,
                              message: "Value cannot exceed 500 characters",
                            },
                            minLength: {
                              value: 10,
                              message:
                                "Value must be at least 10 characters long",
                            },
                          })}
                        />
                        {errors.company_value && <span className='error'>{errors.company_value.message}</span>}
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Company Culture
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          className="input-comn-cls"
                          placeholder={"Enter Company Culture"}
                          style={{ height: "189px", resize: "none" }}
                          {...register("company_culture", {
                            required: 'This field is required',
                            // pattern: {
                            //   value: /^[^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+(?:[\s][^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+)*$/,
                            //   message: "Special characters are not allowed and spaces are not allowed at the start or end",
                            // },
                            validate: {
                              noLeadingOrTrailingSpaces: value => {
                                return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                              },
                            },
                            maxLength: {
                              value: 500,
                              message: "Value cannot exceed 500 characters",
                            },
                            minLength: {
                              value: 10,
                              message:
                                "Value must be at least 10 characters long",
                            },
                          })}
                        />
                        {errors.company_culture && <span className='error'>{errors.company_culture.message}</span>}
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </div>
              <Button
                className="main_btn profile_setup_bottom_btn"
                type="submit"
              >
                Setup Your Profile
              </Button>
            </Form>
          </Container>
        </div>
      </section>
    </>
  )
}

export default EmployerProfileSetup