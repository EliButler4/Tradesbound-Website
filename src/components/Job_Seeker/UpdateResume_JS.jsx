import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import Header_JS from '../../components/Job_Seeker/Header_JS'
import { useForm, useFieldArray, Controller } from "react-hook-form";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Container } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import Modal from "react-bootstrap/Modal";
import { FaEye } from "react-icons/fa";
import {
  ADD_RESUME_DETAILS,
  BASE_URL,
  GET_JOB_TYPE_LISTINGS,
  GET_SKILLS_LISTINGS,
  UPDATE_RESUME_DETAILS,
  UPLOAD_FILE,
} from "../../API";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../Loader";
import { useSelector } from "react-redux";
import { MultiSelect } from "react-multi-select-component";
import moment from "moment";
import html2pdf from "html2pdf.js";
import Autocomplete from "react-google-autocomplete";

function CreateResume() {
  const [rememberMe, setRememberMe] = useState(false);
  const [show, setShow] = useState(false);
  let token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation();
  const [SkillList, setSkillList] = useState([]);
  const [selected, setSelected] = useState([]);
  const [options, setOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(location.state?.data);
  const { jobTypeDetails, loadingg, errorr } = useSelector(
    (state) => state.jobTypeData
  );
  const [jobTypeName, setJobTypeName] = useState("");

  const [workExperience, setWorkExperience] = useState(
    data.work_experience.map((exp) => exp.designation)
  );
  const autoCompleteRef = useRef(null);
  const inputRef = useRef();
  const WorkRef = useRef();
  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
  };
 
  useEffect(() => {
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      optionss
    );

    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      WorkRef.current,
      optionss
    );

    autoCompleteRef.current.addListener("place_changed", () => {
      
      const place = autoCompleteRef.current.getPlace();
      if (place?.geometry) {
        const locationDetails = {
          name: place.name,
          address: place.formatted_address,
          latitude: place.geometry.location.lat(),
          longitude: place.geometry.location.lng(),
          addressComponents: place.address_components,
        };
        const len = locationDetails?.addressComponents?.length;
        setValue("location", inputRef.current.value);
        setValue("address1", locationDetails?.addressComponents[1]?.long_name);
        setValue(
          "postal_code",
          locationDetails?.addressComponents[len - 1]?.long_name
        );
        setValue(
          "country",
          locationDetails?.addressComponents[len - 2]?.long_name
        );
        setValue(
          "state",
          locationDetails?.addressComponents[len - 3]?.long_name
        );
        clearErrors("location");
        clearErrors("address1");
        clearErrors("postal_code");
        clearErrors("country");
        clearErrors("state");
      } else {
        console.log("No details available for the selected place.");
      }
    });
  }, [optionss]);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid },
    getValues,
    setValue,
    watch,
    trigger,
    clearErrors,
  } = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: data,
  });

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
  useEffect(() => {
    window.scrollTo(0, 0);
    
  }, []);
  useEffect(() => {
    // window.scrollTo(0, 0);
    getSkills();
    setSelected(data.skills);
  }, [getValues, workFields]);
  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails.find((job) => job.id == id);

    return jobType ? jobType.job_type : "Job Type Not Found";
  };
  const getSkills = async () => {
    setIsLoading(true);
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

  const dateChangeWorkingExperience = (index) => {
    const getStartDateWorking = getValues(`work_experience.${index}.start_date`);
    const getEndDateWorking = getValues(`work_experience.${index}.end_date`);

    if(getStartDateWorking > getEndDateWorking) {
      setValue(`work_experience.${index}.end_date`, '');
    }
    else if(getEndDateWorking > getStartDateWorking) {
      clearErrors(`work_experience.${index}.start_date`);
      clearErrors(`work_experience.${index}.end_date`);
    }
} 

const dateChangeEducation = (index) => {
  const getStartDateWorking = getValues(`education.${index}.start_date`);
  const getEndDateWorking = getValues(`education.${index}.end_date`);

  if(getStartDateWorking > getEndDateWorking) {     
     setValue(`education.${index}.end_date`, '');
  }
  else if(getEndDateWorking > getStartDateWorking) {
    clearErrors(`education.${index}.start_date`);
    clearErrors(`education.${index}.end_date`);
  }
} 

  const resume_id = data.id;
  const submitHandler = async (data) => {
    const pdf = await generatePdf();
    data.pdf = pdf;
    data.resume_id = resume_id;

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        // 'Content-Type': 'multipart/form-data',
      };
      const response = await axios.post(
        BASE_URL + UPDATE_RESUME_DETAILS,
        data,
        { headers: headers }
      );
      if (response.data.code === 200 && response.data.status === true) {
        navigate("/jobseeker/home");
        toast.success(response.data.message);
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
  const handleClose = () => setShow(false);
  const handleShow = () => {
    if (isValid) {
      setShow(true);
    } else {
      toast.error("Please fill form first");
    }
  };

  const watchedWorkExperience = watch("work_experience");
  const watchedEducation = watch("education");
  const watchedSkills = watch("skills");
  const downloadPDF = () => {
    const element = document.getElementById("resume-content");

    const options = {
      margin: 0.5,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 }, // High resolution for better quality
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().from(element).set(options).save();
  };

  const generatePdf = async () => {
      // const element = document.getElementById("resume-content");
    const element = document.getElementById("temp-pdf");

    const options = {
      margin: 0.5,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    const blob = await html2pdf().set(options).from(element).outputPdf("blob");
    const formData = new FormData();
    formData.append("image", blob);
    formData.append("type", "resume_pdf");
    try {
      const headers = {
        "Content-Type": "multipart/form-data",
      };

      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers,
      });

      if (response.data.code === 200 && response.data.status === true) {
       return response.data.path;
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

  // html2pdf().from(element).set(options).save();
  // };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); 
    }
  }

  return (
    <>
      <Loader isLoading={isLoading} />
      <section className="update-res">
        <Header_JS />
        <div className="comm_page_layout">
          <Container>
            <div className="page_top_head d-flex justify-content-between align-items-center">
              <h4 className="page_heading text-start">Edit Resume</h4>
              <div className="preview-modal">
                <p className="prev-btn-resume" onClick={handleShow}>
                  <FaEye />
                  Preview
                </p>

                <Modal
                  className="modal-resume"
                  show={show}
                  onHide={handleClose}
                  animation={true}
                  centered>
                  <Modal.Header
                    className="border-0 p-0 btn-clode"
                    closeButton></Modal.Header>
                  <Modal.Body className="p-0">
                    <div className="upper-head-resume-show">
                      <div id="resume-content">
                        <div className="head-wrapper-resume d-flex">
                          <div className="inner-name-dsc-resume">
                            <h2>
                              {getValues("name") ? getValues("name") : "Name"}
                            </h2>
                            <p>
                              {getValues("professional_summary")
                                ? getValues("professional_summary")
                                : "Professional Summary"}
                            </p>
                          </div>
                          <div className="detail-resume-address">
                            <p>
                              {getValues("location")
                                ? getValues("location")
                                : "Location"}
                            </p>
                            <p>
                              {getValues("email")
                                ? getValues("email")
                                : "Email"}
                            </p>
                            <p>
                              {getValues("phone_number")
                                ? getValues("phone_number")
                                : "Phone Number"}
                            </p>
                          </div>
                        </div>
                        <div className="experience-resume">
                          {watchedWorkExperience.length > 0 ? (
                            watchedWorkExperience.map((experience, key) => (
                              <div className="inner-work-education" key={key}>
                                <h6>Experience</h6>
                                <h4>
                                  {experience.company_name}
                                  <span>
                                    {getJobTypeNameById(experience.designation)}
                                  </span>
                                </h4>
                                <div className="date-location  d-flex justify-content-between align-items-center">
                                  <h5>
                                    {moment(experience.start_date).format(
                                      "MMM YYYY"
                                    )}{" "}
                                    -{" "}
                                    {experience.isCurrently
                                      ? "Present"
                                      : moment(experience.end_date).format(
                                          "MMM YYYY"
                                        )}
                                  </h5>
                                  <p>{experience.location}</p>
                                </div>
                                <p className="text-main-resume-educa">
                                  {experience.description}
                                </p>
                              </div>
                            ))
                          ) : (
                            <></>
                          )}

                          {watchedEducation.length > 0 ? (
                            watchedEducation.map((education, key) => (
                              <div className="inner-work-education" key={key}>
                                <h6>Education</h6>
                                <h4>{education.degree}</h4>
                                <div className="date-location education-locati gap-4  d-flex justify-content-start align-items-center">
                                  <h5>
                                    {education.start_date} -{" "}
                                    {education.end_date}
                                  </h5>
                                  <p>{education.school_name}</p>
                                </div>
                              </div>
                            ))
                          ) : (
                            <></>
                          )}
                          <div className="inner-work-education marg-b-main-resume">
                            <h6>Skills</h6>
                            <h4>
                              {watchedSkills.length > 0 ? (
                                watchedSkills
                                  .map((skill, key) => skill.label)
                                  .join(", ")
                              ) : (
                                <></>
                              )}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="upper-cancel-save d-flex justify-content-center">
                      <Button
                        onClick={downloadPDF}
                        className="main_btn profile_setup_bottom_btn mt-0 mb-5"
                        type="submit">
                        Download Resume
                      </Button>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
            </div>

            <Form className="comm_form" onSubmit={handleSubmit(submitHandler)}>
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
                        <Form.Control
                          type="text"
                          className="input-comn-cls"
                          placeholder="Enter Location"
                          {...register("location", {
                            required: "This field is required",
                            // pattern: {
                            //   value: /^\S(.*\S)?$/,
                            //   message: "No blank spaces before or after text",
                            // },

                            minLength: {
                              value: 3,
                              message:
                                "Value must be at least 3 characters long",
                            },
                          })}
                          defaultValue={data?.location}
                          ref={inputRef}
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
                            // required: "This field is required",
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
                        {/* {errors.professional_summary && (
                          <span className="error">
                            {errors.professional_summary.message}
                          </span>
                        )} */}
                      </Form.Group>
                    </Col>
                  </Row>
                </div>

                {/* Work Experience start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Work Experience</h4>
                  <p className="default_text_font">
                    Detailing your professional background will add depth and
                    credibility, showcasing your expertise and qualifications
                    effectively to potential collaborators or employers.
                  </p>
                  {workFields.map((item, index) => (
                    <Row className="profile_setup_form_row">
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
                                minLength: {
                                  value: 3,
                                  message: "Value must be at least 3 characters long",
                                },
                                maxLength: {
                                  value: 200,
                                  message: "Value can't be greater than 200 characters long",
                                }
                              }
                            )}
                          />

                          {errors?.work_experience?.[index]?.company_name && (
                            <span className="error">
                             {errors.work_experience[index].company_name.message}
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
                            {jobTypeDetails && jobTypeDetails.length > 0 ? (
                              jobTypeDetails.map((item, key) => (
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
                            type="date"
                            className="input-comn-cls"
                            {...register(
                              `work_experience.${index}.start_date`,
                              { required: "This field is required",
                                onChange: (e) => {
                                  dateChangeWorkingExperience(index);
                                },
                              }
                            )}
                          />
                          {errors.work_experience?.[index]?.start_date && (
                            <span className="error">
                              {errors.work_experience[index].start_date.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>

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
                              {...register(`work_experience.${index}.end_date`, { 
                                required: 'This field is required',
                                validate: {
                                  isAfterStartDate: (value) => {
                                    const start = getValues(`work_experience.${index}.start_date`);
                                    const end = new Date(value);
                                    const endD = new Intl.DateTimeFormat('fr-ca', {year: 'numeric', month: '2-digit',day: '2-digit'}).format(end);
                                    return (
                                      endD > start ||
                                      "End date must be after start date"
                                    );
                                  },
                                }
                              })}
                            />
                            {errors.work_experience?.[index]?.end_date && (
                              <span className="error">{errors.work_experience[index].end_date.message}</span>
                            )}
                          </Form.Group>
                        }
                      </Col>
                      <Col md={12}>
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
                                checked={getValues(
                                  `work_experience.${index}.isCurrently`
                                )}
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
                              {/* <Form.Check
                               label="I am currently working here"
                                type="checkbox"
                                {...register(
                                  `work_experience.${index}.isCurrently`
                                )}
                                checked={getValues(
                                  `work_experience.${index}.isCurrently`
                                )}
                                onChange={() =>
                                  workFields.forEach((_, i) => {
                                    setValue(
                                      `work_experience.${i}.isCurrently`,
                                      i === index
                                    );
                                  })
                                }
                              /> */}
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
                            defaultValue={data?.work_experience[index]?.job_location}
                            apiKey={'AIzaSyCLwHtsSWt2rDHfOlVp96YdZLWDTzmyin8'}
                            onPlaceSelected={(place) => {
                              const locationDetails = {
                                name: place?.name,
                                address: place?.formatted_address,
                                latitude: place?.geometry.location.lat(),
                                longitude: place?.geometry.location.lng(),
                                addressComponents: place?.address_components,
                              };
                              const len = locationDetails?.addressComponents?.length;
                              if(len > 0) {
                                setValue(`work_experience.${index}.job_location`, locationDetails.addressComponents[0].long_name)
                              }
                              clearErrors(`work_experience.${index}.job_location`);
                            }}
                            onChange={(event) => {
                              if (event.target.value.length === 0) {
                                setValue(`work_experience.${index}.job_location`, '')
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
                          {errors.work_experience?.[index]?.job_location && (<span className="error">{errors.work_experience[index].job_location.message}</span>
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
                  {educationFields.map((item, index) => (
                    <Row key={item.id} className="profile_setup_form_row">
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            School/University Name
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter school/University name"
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
                            Degree/Certification (If Applicable)
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Degree/Diploma"
                            {...register(`education.${index}.degree`, {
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
                            })}
                          />
                          {/* {errors.education?.[index]?.degree && (
                            <span className="error">
                              {errors.education[index].degree.message}
                            </span>
                          )} */}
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
                                dateChangeEducation(index);                               
                              },
                            })}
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
                                  const start = getValues(`education.${index}.start_date`);
                                  const end = new Date(value);
                                  const endD = new Intl.DateTimeFormat('fr-ca', {year: 'numeric', month: '2-digit',day: '2-digit'}).format(end);
                                  return (
                                    endD > start ||
                                    "End date must be after start date"
                                  );
                                },
                              }
                            })}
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

                {/* Skills start here  */}

                <div className="comm_form_border_box">
                  <h4 className="comm_sub_heading">Top Five Skills</h4>
                  <p className="default_text_font">
                    Highlighting your key competencies will showcase your
                    strengths and expertise, enhancing your profile’s impact and
                    demonstrating your capability in relevant areas of your
                    field.
                  </p>

                  <Col md={12} className="comn-inpt-form">
                    <Form.Label className="label-clas-comon form-label">Options</Form.Label>
                    <Controller
                      name="skills"
                      control={control}
                      defaultValue={[]}
                      render={({ field }) => (
                        <MultiSelect
                          options={options}
                          value={selected}
                          onChange={(value) => {
                            if(value.length <= 5) {
                            setSelected(value);
                            field.onChange(value);
                          }}}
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
                  </Col>
                </div>
              </div>
              <div className="upper-cancel-save d-flex">
                <Button
                  className="main_btn profile_setup_bottom_btn"
                  type="submit">
                  Update Resume
                </Button>
                <Button
                  className="main_btn profile_setup_bottom_btn outline-btn"
                  onClick={() => navigate('/jobseeker/edit-resume')}>
                  Back
                </Button>
              </div>
            </Form>
          </Container>
        </div>
        <div id="temp-pdf">
          <div className="head-wrapper-resume d-flex">
            <div className="inner-name-dsc-resume">
              <h2>{getValues("name") ? getValues("name") : "Name"}</h2>
              <p>
                {getValues("professional_summary")
                  ? getValues("professional_summary")
                  : "Professional Summary"}
              </p>
            </div>
            <div className="detail-resume-address">
              <p>
                {getValues("location") ? getValues("location") : "Location"}
              </p>
              <p>{getValues("email") ? getValues("email") : "Email"}</p>
              <p>
                {getValues("phone_number")
                  ? getValues("phone_number")
                  : "Phone Number"}
              </p>
            </div>
          </div>
          <div className="experience-resume">
            {watchedWorkExperience.length > 0 ? (
              watchedWorkExperience.map((experience, key) => (
                <div className="inner-work-education" key={key}>
                  <h6>Experience</h6>
                  <h4>
                    {experience.company_name}
                    <span>{getJobTypeNameById(experience.designation)}</span>
                  </h4>
                  <div className="date-location  d-flex justify-content-between align-items-center">
                    <h5>
                      {moment(experience.start_date).format("MMM YYYY")} -{" "}
                      {experience.isCurrently
                        ? "Present"
                        : moment(experience.end_date).format("MMM YYYY")}
                    </h5>
                    <p>{experience.location}</p>
                  </div>
                  <p className="text-main-resume-educa">
                    {experience.description}
                  </p>
                </div>
              ))
            ) : (
              <></>
            )}

            {watchedEducation.length > 0 ? (
              watchedEducation.map((education, key) => (
                <div className="inner-work-education" key={key}>
                  <h6>Education</h6>
                  <h4>{education.degree}</h4>
                  <div className="date-location education-locati gap-4  d-flex justify-content-start align-items-center">
                    <h5>
                      {education.start_date} - {education.end_date}
                    </h5>
                    <p>{education.school_name}</p>
                  </div>
                </div>
              ))
            ) : (
              <></>
            )}
            <div className="inner-work-education marg-b-main-resume">
              <h6>Skills</h6>
              <h4>
                {watchedSkills.length > 0 ? (
                  watchedSkills.map((skill, key) => skill.label).join(", ")
                ) : (
                  <></>
                )}
              </h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CreateResume;
