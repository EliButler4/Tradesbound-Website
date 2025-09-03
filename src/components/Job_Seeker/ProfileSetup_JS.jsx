import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Header_JS from "./Header_JS";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Container } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  BASE_URL,
  COMPLETE_PROFILE_JOBSEEKER,
  GET_JOB_TYPE_LISTINGS,
  GET_SKILLS_LISTINGS,
  UPLOAD_FILE,
} from "../../API";
import Loader from "../Loader";
import { useDropzone } from "react-dropzone";
import { MultiSelect } from "react-multi-select-component";
import Autocomplete from "react-google-autocomplete";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

function ProfileSetup_JS() {
  let token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [profilePicture, setProfilePicture] = useState();
  const [options, setOptions] = useState([]);
  const [SkillList, setSkillList] = useState([]);
  const [selected, setSelected] = useState([]);
  const [rememberMe, setRememberMe] = useState(false);
  const [jobTypeList, setjobTypeList] = useState();
  const userData = location?.state?.data;

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [startEducationDate, setStartEducationDate] = useState('');
  const [endEducationDate, setEndEducationDate] = useState('');

  const locationInputRef = useRef();

  useEffect(() => {
    if (startDate && new Date(endDate) < new Date(startDate)) {
      setEndDate('');
    }
    if (startEducationDate && new Date(endEducationDate) < new Date(startEducationDate)) {
      setEndEducationDate('');
    }
  }, [startDate, endDate, startEducationDate, endEducationDate]);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    setFocus,
    getValues,
    setValue,
    trigger,
    clearErrors,
    watch
  } = useForm({
    defaultValues: {
      work_experience: [
        {
          designation: "",
          start_date: "",
          end_date: "",
          job_location: "",
          description: "",
          isCurrently: false,
        },
      ],
      education: [
        { school_name: "", degree: "", start_date: "", end_date: "" },
      ],
      recommendation: [
        { organisation_name: "", issue_month: "", issue_date: "" },
      ],
      // skills: [{ skill: '' }],
      achievements: [{ achievement: "", description: "" }],
    },
  });

  const WebsiteTooltip = (
    <Tooltip id="tooltip" className="custom-tooltip">
      If this does not apply to you, please type N/A.
    </Tooltip>
  );

  const dateInputRef = useRef(null);

  const handleClick = () => {
    // Trigger the datepicker to open
    dateInputRef.current?.click();
  };

  useEffect(() => {
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      setFocus(firstErrorField);
    }
  }, [errors, setFocus]);


  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  }

  const autoCompleteRef = useRef();
  // const autoCompleteWorkRef = useRef();
  const inputRef = useRef();
  // const WorkRef = useRef();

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
      const place = autoCompleteRef?.current?.getPlace();

      if (place?.geometry) {
        const locationDetails = {
          name: place?.name,
          address: place?.formatted_address,
          latitude: place?.geometry.location.lat(),
          longitude: place?.geometry.location.lng(),
          addressComponents: place?.address_components,
        };

        setValue("location", locationDetails?.addressComponents[0]?.long_name);
        clearErrors("location");

      } else {
        console.log("No details available for the selected place.");
      }
    });
  }, [optionss]);


  useEffect(() => {
    setValue("name", userData?.username);
    setValue("email", userData?.email);
    getJobTypes();
    getSkills();
  }, []);

  const {
    fields: workFields,
    append: appendWork,
    remove: removeWork,
  } = useFieldArray({
    control,
    name: "work_experience",
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });

  const {
    fields: recommendationsFields,
    append: appendrecommendations,
    remove: removerecommendations,
  } = useFieldArray({
    control,
    name: "recommendation",
  });


  const {
    fields: achievementsFields,
    append: appendachievements,
    remove: removeachievements,
  } = useFieldArray({
    control,
    name: "achievements",
  });

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length > 1) {
      toast.error("Only one file can be uploaded.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];
    const file = acceptedFiles[0];

    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error("Only JPEG and PNG files under 5MB are allowed.");
      return;
    }
    clearErrors("image");

    const imageUrl = URL.createObjectURL(file);
    setPreviewUrl(imageUrl);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "users");
    try {
      const headers = {
        "Content-Type": "multipart/form-data",
      };

      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers,
      });

      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message);
        setProfilePicture(response.data.path);
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {
      const errorMessage =
        error.response?.data.error_description || "An error occurred";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
  });

  const submitHandler = async (data) => {
    data.image = profilePicture;

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        // 'Content-Type': 'multipart/form-data',
      };
      const response = await axios.post(
        BASE_URL + COMPLETE_PROFILE_JOBSEEKER,
        data,
        { headers: headers }
      );
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message);
        navigate("/jobseeker/home");
      } else if (response.data.code === 403 && response.data.status === false) {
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

  const getJobTypes = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_TYPE_LISTINGS, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        setjobTypeList(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        setjobTypeList(response.data.data);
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
  const getSkills = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_SKILLS_LISTINGS, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        const options = response.data.data.map((item) => ({
          label: item.skill,
          value: item.id,
        }));
        setOptions(options);
        setSkillList(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        setSkillList(response.data.data);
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
      <section>
        <div className="head-profile">
          <div className="container" style={{cursor: 'pointer'}}>
            <h3>LOGO</h3>
          </div>
        </div>
        <div className="comm_page_layout">
          <Container>
            <div className="page_top_head">
              <h4 className="page_heading text-start">Setup Your Profile</h4>
              <p className="default_text_font">
                Feel free to adjust the details to better match your specific
                experience and career goals!
              </p>
            </div>
            <Form onSubmit={handleSubmit(submitHandler)}>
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
                    <Col lg={2} md={3} className="mb-5">
                      <div className="comn-inpt-form mb-0 text-muted-error">
                        <Form.Group controlId="postalcode">
                          <div
                            {...getRootProps({ className: "dropzone" })}
                            style={{
                              border: "2px dashed #ccc",
                              padding: "20px",
                              borderRadius: "5px",
                              textAlign: "center",
                            }}>
                            <input {...getInputProps()} />
                            <i class="fa-solid fa-cloud-arrow-up"></i>
                            <p>
                              Drag & drop image file here, or click to select
                              files
                            </p>
                            {errors.audio && (
                              <span className="error">
                                {errors.audio.message}
                              </span>
                            )}
                          </div>
                        </Form.Group>
                      </div>
                    </Col>
                    <Col md={6}>
                      {previewUrl && (
                        <div className="preview-img-setup">
                          <img src={previewUrl} alt="Preview" />
                        </div>
                      )}
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Name
                        </Form.Label>
                        <Form.Control
                          type="text"
                          className="input-comn-cls"
                          placeholder="Enter name"
                          {...register("name", {
                            required: "This field is required",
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
                        {errors.name && (
                          <span className="error">{errors.name.message}</span>
                        )}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Location
                        </Form.Label>
                      
                        <Autocomplete type="text" className="input-comn-cls"
                          placeholder="Enter Location"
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
                          ref={locationInputRef}
                        />
                        {errors.location && (
                          <span className="error">
                            {errors.location.message}
                          </span>
                        )}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Phone number
                        </Form.Label>
                        <Form.Control
                          type="number"
                          className="input-comn-cls"
                          placeholder="Enter phone number"
                          {...register("phone_number", {
                            required: "This field is required",
                          })}
                        />
                        {errors.phone_number && (
                          <span className="error">
                            {errors.phone_number.message}
                          </span>
                        )}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group
                        controlId="formBasicPassword"
                        className="comn-class-inputs">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="email@example.com"
                          {...register("email", {
                            required: "This field is required",
                            pattern: {
                              value:
                                /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                              message: "Invalid email address",
                            },
                          })}
                          disabled
                        />
                        {errors.email && (
                          <span className="error">{errors.email.message}</span>
                        )}
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Professional Summary (Optional)
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          className="input-comn-cls"
                          placeholder={"Enter Professional Summary"}
                          style={{ height: "189px", resize: "none" }}
                          {...register("professional_summary", {
                            validate: (value) => {
                              const trimmedValue = value.trim(); 
                              if (trimmedValue === "") return true; 
                              if (trimmedValue.length < 10)
                                return "Value must be at least 10 characters long";
                              if (trimmedValue.length > 500)
                                return "Value cannot exceed 500 characters";
                              return true;
                            },
                          })}
                          onBlur={(e) => {
                            e.target.value = e.target.value.trim();
                            trigger("professional_summary");
                          }}
                        />
                        {errors.professional_summary && (
                          <span className="error">
                            {errors.professional_summary.message}
                          </span>
                        )}
                      </Form.Group>
                    </Col>
                  </Row>
                </div>

                {/* Work Experience start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Previous Work Completed</h4>
                  <p className="default_text_font">
                    Detailing your professional background will add depth and
                    credibility, showcasing your expertise and qualifications
                    effectively to potential collaborators or employers.
                  </p>
                  {workFields.map((item, index) => (
                    <Row key={item.id} className="profile_setup_form_row">
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Company Name
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Company Name"
                            {...register(
                              `work_experience.${index}.company_name`,
                              {
                                required: "This field is required",
                                // pattern: {
                                //   value: /^\S(.*\S)?$/,
                                //   message: "No blank spaces before or after text",
                                // },
                              }
                            )}
                          />

                          {errors.work_experience?.[index]?.company_name && (
                            <span className="error">
                              {errors.work_experience?.[index]?.company_name.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Designation/Job Title
                          </Form.Label>
                          <Form.Select
                            {...register(
                              `work_experience.${index}.designation`,
                              {
                                required: "This field is required",
                              }
                            )}>
                            <option value="">Select</option>
                            {jobTypeList && jobTypeList.length > 0 ? (
                              jobTypeList.map((item, key) => (
                                <option value={item.id}>{item.job_type}</option>
                              ))
                            ) : (
                              <></>
                            )}
                          </Form.Select>

                          {errors.work_experience?.[index]?.designation && (
                            <span className="error">
                              {
                                errors.work_experience[index].designation
                                  .message
                              }
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Start Date
                          </Form.Label>
                          <Form.Control
                            ref={dateInputRef}
                            type="date"
                            className="input-comn-cls"
                            {...register(
                              `work_experience.${index}.start_date`,
                              {
                                required: "This field is required",
                                onChange: (e) => {
                                  setStartDate(e.target.value);
                                },
                              }
                            )}
                            onClick={handleClick}
                            style={{ cursor: 'pointer' }}
                          />
                          {errors.work_experience?.[index]?.start_date && (
                            <span className="error">
                              {errors.work_experience[index].start_date.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        {/* <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            End Date
                          </Form.Label>
                          <Form.Control
                            type="date"
                            className="input-comn-cls"
                            {...register(`work_experience.${index}.end_date`, {
                              required: "This field is required",
                              validate: {
                                isAfterStartDate: (value) => {
                                  const start = new Date(startDate);
                                  const end = new Date(value);
                                  return (
                                    end > start ||
                                    "End date must be after start date"
                                  );
                                },
                              },
                              onChange: (e) => {
                                setEndDate(e.target.value);
                              },
                            })}
                          />
                          {errors.work_experience?.[index]?.end_date && (
                            <span className="error">
                              {errors.work_experience[index].end_date.message}
                            </span>
                          )}
                        </Form.Group> */}
                        {watch(`work_experience.${index}.isCurrently`) ?
                          <Form.Group className="cst_input_formGroup">
                            <Form.Label className="label-clas-comon">End Date</Form.Label>
                            <Form.Control
                              type="text"
                              className="input-comn-cls"
                              value="Present"
                              disabled
                            />
                          </Form.Group>
                          :
                          <Form.Group className="cst_input_formGroup">
                            <Form.Label className="label-clas-comon">End Date</Form.Label>
                            <Form.Control
                              type="date"
                              className="input-comn-cls"
                              {...register(`work_experience.${index}.end_date`,
                                {
                                  required: 'This field is required',
                                  validate: {
                                    isAfterStartDate: (value) => {
                                      const start = new Date(startDate);
                                      const end = new Date(value);
                                      return (
                                        end > start ||
                                        "End date must be after start date"
                                      );
                                    },
                                  },
                                  onChange: (e) => {
                                    setEndDate(e.target.value);
                                  },
                                }
                              )}
                              style={{ cursor: 'pointer' }}
                            />
                            {errors.work_experience?.[index]?.end_date && (
                              <span className="error">{errors.work_experience[index].end_date.message}</span>
                            )}
                          </Form.Group>
                        }
                      </Col>
                      <Col md={6}>
                        <div className="upper-main-forgot-pass d-flex">
                          <div className="">
                            <Form.Group className="custom-checkbox currently_working_checkbox">
                              <Form.Check
                                type="checkbox"
                                label="I am currently working here"
                                id={`checkbox${index}`}
                                {...register(
                                  `work_experience.${index}.isCurrently`
                                )}
                                checked={getValues(`work_experience.${index}.isCurrently`)}
                                onClick={() => {
                                  if (watch(`work_experience.${index}.isCurrently`) === true) {
                                    setValue(`work_experience.${index}.isCurrently`, false)
                                  }
                                  else {
                                    workFields.forEach((_, i) => {
                                      setValue(`work_experience.${i}.isCurrently`, i === index);
                                    })
                                  }
                                }}
                              />
                            </Form.Group>
                          </div>
                        </div>
                      </Col>
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Location
                          </Form.Label>

                          <Autocomplete
                            type="text"
                            className="input-comn-cls"

                            placeholder="Enter Location"
                            {...register(
                              `work_experience.${index}.job_location`,
                              {
                                required: "This field is required",

                                minLength: {
                                  value: 3,
                                  message:
                                    "Value must be at least 3 characters long",
                                },
                              }
                            )}
                            onPlaceSelected={(place) => {
                              const locationDetails = {
                                name: place.name,
                                address: place.formatted_address,
                                latitude: place.geometry.location.lat(),
                                longitude: place.geometry.location.lng(),
                                addressComponents: place.address_components,
                              };
                              const len = locationDetails?.addressComponents?.length;
                              setValue(`work_experience.${index}.job_location`, locationDetails.addressComponents[0].long_name)
                              clearErrors(`work_experience.${index}.job_location`);
                            }}
                            onChange={(event) => {
                              if (event.target.value.length === 0) {
                                setValue(`work_experience.${index}.job_location`, '');
                                clearErrors(`work_experience.${index}.job_location`);
                              }
                            }}
                            onBlur={() => {
                              if (!getValues(`work_experience.${index}.job_location`)) {
                                setValue(`work_experience.${index}.job_location`, '');
                              }
                            }}
                            onKeyDown={handleKeyDown}
                          />
                          {errors.work_experience?.[index]?.job_location && (
                            <span className="error">
                              {
                                errors.work_experience[index].job_location.message
                              }
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Description
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            className="input-comn-cls"
                            placeholder="Enter Description"
                            style={{ height: "189px", resize: "none" }}
                            {...register(
                              `work_experience.${index}.description`,
                              {
                                required: "This field is required",
                                // pattern: {
                                //   value: /^\S(.*\S)?$/,
                                //   message: "No blank spaces before or after text",
                                // },
                                maxLength: {
                                  value: 500,
                                  message: "Value cannot exceed 500 characters",
                                },
                                minLength: {
                                  value: 10,
                                  message:
                                    "Value must be at least 10 characters long",
                                },
                              }
                            )}
                          />
                          {errors.work_experience?.[index]?.description && (
                            <span className="error">
                              {
                                errors.work_experience[index].description
                                  .message
                              }
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {workFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            className="comm_inner_form_btn"
                            type="button"
                            onClick={() => removeWork(index)}>
                            Remove Experience
                          </Button>
                        </Col>
                      )}
                    </Row>
                  ))}
                  <Button
                    className="comm_inner_form_btn"
                    type="button"
                    onClick={() => appendWork({})}>
                    <FaPlus color="#1B6392" fontSize="18px" /> Add Work
                    Experience
                  </Button>
                </div>

                {/* Education start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Education</h4>
                  <p className="default_text_font">
                    Highlighting your academic qualifications will provide
                    insight into your expertise and enhance your credibility,
                    demonstrating your foundational knowledge and skills.
                  </p>
                  {/* <Row className="profile_setup_form_row">
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon"> School/University Name</Form.Label>
                        <Form.Control
                          type="text" className="input-comn-cls" placeholder="Enter school/University name"
                          {...register("school_name", {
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
                        {errors.school_name && (<span className="error">{errors.school_name.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Degree/diploma</Form.Label>
                        <Form.Control
                          type="text" className="input-comn-cls" placeholder="EnterDegree/diploma"
                          {...register("degree", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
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
                        {errors.degree && (<span className="error">{errors.degree.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Start Date
                        </Form.Label>
                        <Form.Control
                          type="date"
                          className="input-comn-cls"
                          placeholder="Enter Start Date"
                          {...register("start_date", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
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
                        {errors.start_date && (<span className="error">{errors.start_date.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          End Date
                        </Form.Label>
                        <Form.Control
                          type="date"
                          className="input-comn-cls"
                          placeholder="Enter End Date"
                          {...register("end_date", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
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
                        {errors.end_date && (<span className="error">{errors.end_date.message}</span>)}
                      </Form.Group>
                    </Col>
                  </Row> */}
                  {educationFields.map((item, index) => (
                    <Row key={item.id} className="profile_setup_form_row">
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Trade School/College
                            <OverlayTrigger placement="top" overlay={WebsiteTooltip}>
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="cst_tool_icon"
                              >
                                <path
                                  d="M7.499 6.5C7.499 6.36739 7.44632 6.24021 7.35255 6.14645C7.25879 6.05268 7.13161 6 6.999 6C6.86639 6 6.73921 6.05268 6.64545 6.14645C6.55168 6.24021 6.499 6.36739 6.499 6.5V9.5C6.499 9.63261 6.55168 9.75979 6.64545 9.85355C6.73921 9.94732 6.86639 10 6.999 10C7.13161 10 7.25879 9.94732 7.35255 9.85355C7.44632 9.75979 7.499 9.63261 7.499 9.5V6.5ZM7.749 4.5C7.749 4.69878 7.67003 4.88942 7.52948 5.02998C7.38892 5.17054 7.19828 5.2495 6.9995 5.2495C6.80072 5.2495 6.61008 5.17054 6.46952 5.02998C6.32896 4.88942 6.25 4.69878 6.25 4.5C6.25 4.30135 6.32891 4.11084 6.46938 3.97038C6.60984 3.82991 6.80035 3.751 6.999 3.751C7.19765 3.751 7.38816 3.82991 7.52862 3.97038C7.66909 4.11084 7.749 4.30135 7.749 4.5ZM7 0C5.14348 0 3.36301 0.737498 2.05025 2.05025C0.737498 3.36301 0 5.14348 0 7C0 8.85652 0.737498 10.637 2.05025 11.9497C3.36301 13.2625 5.14348 14 7 14C8.85652 14 10.637 13.2625 11.9497 11.9497C13.2625 10.637 14 8.85652 14 7C14 5.14348 13.2625 3.36301 11.9497 2.05025C10.637 0.737498 8.85652 0 7 0ZM1 7C1 6.21207 1.15519 5.43185 1.45672 4.7039C1.75825 3.97595 2.20021 3.31451 2.75736 2.75736C3.31451 2.20021 3.97595 1.75825 4.7039 1.45672C5.43185 1.15519 6.21207 1 7 1C7.78793 1 8.56815 1.15519 9.2961 1.45672C10.0241 1.75825 10.6855 2.20021 11.2426 2.75736C11.7998 3.31451 12.2417 3.97595 12.5433 4.7039C12.8448 5.43185 13 6.21207 13 7C13 8.5913 12.3679 10.1174 11.2426 11.2426C10.1174 12.3679 8.5913 13 7 13C5.4087 13 3.88258 12.3679 2.75736 11.2426C1.63214 10.1174 1 8.5913 1 7Z"
                                  fill="#323238"
                                />
                              </svg>
                            </OverlayTrigger>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Trade School/College"
                            {...register(`education.${index}.school_name`, {
                              required: "This field is required",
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
                          {errors.education?.[index]?.school_name && (
                            <span className="error">
                              {errors.education[index].school_name.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Degree/Certifications
                            <OverlayTrigger placement="top" overlay={WebsiteTooltip}>
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="cst_tool_icon"
                              >
                                <path
                                  d="M7.499 6.5C7.499 6.36739 7.44632 6.24021 7.35255 6.14645C7.25879 6.05268 7.13161 6 6.999 6C6.86639 6 6.73921 6.05268 6.64545 6.14645C6.55168 6.24021 6.499 6.36739 6.499 6.5V9.5C6.499 9.63261 6.55168 9.75979 6.64545 9.85355C6.73921 9.94732 6.86639 10 6.999 10C7.13161 10 7.25879 9.94732 7.35255 9.85355C7.44632 9.75979 7.499 9.63261 7.499 9.5V6.5ZM7.749 4.5C7.749 4.69878 7.67003 4.88942 7.52948 5.02998C7.38892 5.17054 7.19828 5.2495 6.9995 5.2495C6.80072 5.2495 6.61008 5.17054 6.46952 5.02998C6.32896 4.88942 6.25 4.69878 6.25 4.5C6.25 4.30135 6.32891 4.11084 6.46938 3.97038C6.60984 3.82991 6.80035 3.751 6.999 3.751C7.19765 3.751 7.38816 3.82991 7.52862 3.97038C7.66909 4.11084 7.749 4.30135 7.749 4.5ZM7 0C5.14348 0 3.36301 0.737498 2.05025 2.05025C0.737498 3.36301 0 5.14348 0 7C0 8.85652 0.737498 10.637 2.05025 11.9497C3.36301 13.2625 5.14348 14 7 14C8.85652 14 10.637 13.2625 11.9497 11.9497C13.2625 10.637 14 8.85652 14 7C14 5.14348 13.2625 3.36301 11.9497 2.05025C10.637 0.737498 8.85652 0 7 0ZM1 7C1 6.21207 1.15519 5.43185 1.45672 4.7039C1.75825 3.97595 2.20021 3.31451 2.75736 2.75736C3.31451 2.20021 3.97595 1.75825 4.7039 1.45672C5.43185 1.15519 6.21207 1 7 1C7.78793 1 8.56815 1.15519 9.2961 1.45672C10.0241 1.75825 10.6855 2.20021 11.2426 2.75736C11.7998 3.31451 12.2417 3.97595 12.5433 4.7039C12.8448 5.43185 13 6.21207 13 7C13 8.5913 12.3679 10.1174 11.2426 11.2426C10.1174 12.3679 8.5913 13 7 13C5.4087 13 3.88258 12.3679 2.75736 11.2426C1.63214 10.1174 1 8.5913 1 7Z"
                                  fill="#323238"
                                />
                              </svg>
                            </OverlayTrigger>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Degree/Certifications"
                            {...register(`education.${index}.degree`, {
                              required: "This field is required",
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
                          {errors.education?.[index]?.degree && (
                            <span className="error">
                              {errors.education[index].degree.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Start Date
                          </Form.Label>
                          <Form.Control
                            type="date"
                            className="input-comn-cls"
                            {...register(`education.${index}.start_date`, {
                              required: "This field is required",
                              onChange: (e) => {
                                setStartEducationDate(e.target.value);
                              },
                            })}
                            style={{ cursor: 'pointer' }}
                          />
                          {errors.education?.[index]?.start_date && (
                            <span className="error">
                              {errors.education[index].start_date.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            End Date
                          </Form.Label>
                          <Form.Control
                            type="date"
                            className="input-comn-cls"
                            {...register(`education.${index}.end_date`, {
                              required: "This field is required",
                              validate: {
                                isAfterStartDate: (value) => {
                                  const start = new Date(startEducationDate);
                                  const end = new Date(value);
                                  return (
                                    end > start ||
                                    "End date must be after start date"
                                  );
                                },
                              },
                              onChange: (e) => {
                                setEndEducationDate(e.target.value);
                              },
                            })}
                            style={{ cursor: 'pointer' }}
                          />
                          {errors.education?.[index]?.end_date && (
                            <span className="error">
                              {errors.education[index].end_date.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {educationFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            type="button"
                            className="comm_inner_form_btn"
                            onClick={() => removeEducation(index)}>
                            Remove Education
                          </Button>
                        </Col>
                      )}
                    </Row>
                  ))}
                  <Button
                    type="button"
                    className="comm_inner_form_btn"
                    onClick={() =>
                      appendEducation({
                        school_name: "",
                        degree: "",
                        start_date: "",
                        end_date: "",
                      })
                    }>
                    <FaPlus color="#1B6392" fontSize="18px" /> Add Education
                  </Button>
                </div>

                {/* Recommendation start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Recommendation (Optional)</h4>
                  <p className="default_text_font">
                    Including relevant certifications will underscore your
                    expertise and qualifications, adding credibility and
                    demonstrating your commitment to professional development
                    and industry standards.
                  </p>
                  {recommendationsFields.map((item, index) => (
                    <Row key={item.id} className="profile_setup_form_row">
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Organization
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Organization Name"
                            {...register(
                              `recommendation.${index}.organisation_name`,
                              {
                                // required: "This field is required",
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
                              }
                            )}
                          />
                          {errors.recommendation?.[index]
                            ?.organisation_name && (
                              <span className="error">
                                {
                                  errors.recommendation[index].organisation_name
                                    .message
                                }
                              </span>
                            )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Issue Month
                          </Form.Label>
                          <Form.Select
                            {...register(
                              `recommendation.${index}.issue_month`,
                              // { required: "This field is required" }
                            )}>
                            <option value="">Select Month</option>
                            {/* Add month options */}
                            <option value="January">January</option>
                            <option value="February">February</option>
                            <option value="March">March</option>
                            <option value="April">April</option>
                            <option value="May">May</option>
                            <option value="June">June</option>
                            <option value="July">July</option>
                            <option value="August">August</option>
                            <option value="September">September</option>
                            <option value="October">October</option>
                            <option value="November">November</option>
                            <option value="December">December</option>
                            {/* ... other months */}
                          </Form.Select>
                          {errors.recommendation?.[index]?.issue_month && (
                            <span className="error">
                              {errors.recommendation[index].issue_month.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Issue Year
                          </Form.Label>
                          <Form.Select
                            {...register(`recommendation.${index}.issue_date`, {
                              // required: "This field is required",
                            })}>
                            <option value="">Select Year</option>
                            {/* Add date options (1-31) */}
                            {(() => {
                              const currentYear = new Date().getFullYear();
                              // Create an array of future years (e.g., current year to current year + 10)
                              return Array.from(
                                { length: 15 },
                                (_, i) => currentYear + i
                              ).map((year) => (
                                <option key={year} value={year}>
                                  {year}
                                </option>
                              ));
                            })()}
                          </Form.Select>
                          {errors.recommendation?.[index]?.issue_date && (
                            <span className="error">
                              {errors.recommendation[index].issue_date.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {recommendationsFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            type="button"
                            className="comm_inner_form_btn"
                            onClick={() => removerecommendations(index)}>
                            Remove Recommendation
                          </Button>
                        </Col>
                      )}
                    </Row>
                  ))}
                  <Button
                    type="button"
                    className="comm_inner_form_btn"
                    onClick={() =>
                      appendrecommendations({
                        organisation_name: "",
                        issue_month: "",
                        issue_date: "",
                      })
                    }>
                    <FaPlus color="#1B6392" fontSize="18px" /> Add
                    Recommendation
                  </Button>
                </div>

                {/* Skills start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Main 5 skills</h4>
                  <p className="default_text_font">
                    Highlighting your key competencies will showcase your
                    strengths and expertise, enhancing your profile’s impact and
                    demonstrating your capability in relevant areas of your
                    field.
                  </p>
                  <Col md={12}>
                    <Form.Group className="cst_input_formGroup cst_multiSelect_formGroup">
                      <Controller
                        name="skills"
                        control={control}
                        render={({ field }) => (
                          <MultiSelect
                            options={options}
                            value={selected}
                            hasSelectAll={false}
                            onChange={(value) => {
                              if (value.length <= 5) {
                                setSelected(value);
                                field.onChange(value);
                              }
                              else {
                                toast.error("Maximum 5 skills you can select.")
                              }
                            }}
                            labelledBy="Select"
                          />
                        )}
                        {...register("skills", {
                          required: "This field is required",
                          validate: (value) => value.length <= 5 || "You can selected at max 5 skills."
                        })}
                      />
                      {errors.skills && (
                        <span className="error">{errors.skills.message}</span>
                      )}
                    </Form.Group>
                  </Col>
                </div>

                {/* Achievements start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Projects/Skill Tests</h4>
                  <p className="default_text_font">
                    Highlighting significant accomplishments will showcase your
                    successes and contributions, enhancing your profile’s
                    credibility and demonstrating your ability to deliver
                    impactful results.
                  </p>
                  {/* <Row className="profile_setup_form_row">
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">Achievement Name</Form.Label>
                        <Form.Control
                          type="text" className="input-comn-cls" placeholder="Enter Achievement name"
                          {...register("achievement", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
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
                        {errors.achievement && (<span className="error">{errors.achievement.message}</span>)}
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group className="cst_input_formGroup">
                        <Form.Label className="label-clas-comon">
                          Description
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          className="input-comn-cls"
                          placeholder={"Enter Professional Summary"}
                          style={{ height: "189px", resize: "none" }}
                          {...register("description", {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S(.*\S)?$/,
                              message: "No blank spaces before or after text",
                            },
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
                        {errors.description && <span className='error'>{errors.description.message}</span>}
                      </Form.Group>
                    </Col>
                  </Row> */}
                  {achievementsFields.map((field, index) => (
                    <Row className="profile_setup_form_row" key={field.id}>
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Projects Name
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter projects name"
                            {...register(`achievements.${index}.achievement`, {
                              required: "This field is required",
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
                          {errors.achievements?.[index]?.achievement && (
                            <span className="error">
                              {errors.achievements[index].achievement.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Description
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            className="input-comn-cls"
                            placeholder="Enter Description"
                            style={{ height: "189px", resize: "none" }}
                            {...register(`achievements.${index}.description`, {
                              required: "This field is required",
                              // pattern: {
                              //   value: /^\S(.*\S)?$/,
                              //   message: "No blank spaces before or after text",
                              // },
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
                          {errors.achievements?.[index]?.description && (
                            <span className="error">
                              {errors.achievements[index].description.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {achievementsFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            className="comm_inner_form_btn"
                            onClick={() => removeachievements(index)}>
                            Remove Project
                          </Button>
                        </Col>
                      )}
                    </Row>
                  ))}
                  <Button
                    className="comm_inner_form_btn"
                    type="button"
                    onClick={() =>
                      appendachievements({ achievement: "", description: "" })
                    }>
                    <FaPlus
                      className="comm_inner_form_btn"
                      color="#1B6392"
                      fontSize="18px"
                    />{" "}
                    Add Project
                  </Button>
                </div>
              </div>
              <Button
                className="main_btn profile_setup_bottom_btn"
                type="submit">
                Setup Your Profile
              </Button>
            </Form>
          </Container>
        </div>
      </section>
    </>
  );
}

export default ProfileSetup_JS;
