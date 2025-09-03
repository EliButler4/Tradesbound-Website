import React, { useEffect, useRef, useState } from "react";
import { Modal, Pagination, Row, Col } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import rpo from '../../Assets/Images/hg.png'
import Header_JS from '../../components/Job_Seeker/Header_JS'
import Button from "react-bootstrap/Button";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { BASE_URL, GET_JOB_DETAIL, GET_SAVE_JOB, SAVE_JOB, USER_APPLIED_JOB, GET_JOB_ALERT_TITLES, CREATE_JOB_ALERT } from "../../API";
import { useSelector } from "react-redux";
import Footer from '../../components/Footer';
import { useForm } from "react-hook-form";
function JobDetails() {
  let token = localStorage.getItem("token");
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const [jobAppliedDetail, setJobAppliedDetail] = useState()
  const [jobDetail, setJobDetail] = useState()
  const [isSaved, setIsSaved] = useState()
  const [show, setShow] = useState(false);
  const [jobTitles, setJobTitles] = useState([])
  const [jobKeyword, setJobKeyword] = useState('');
  const autoCompleteRef = useRef(null);
  const WorkRef = useRef();
  const [jobId, setJobID] = useState('');
  const [jobLocation, setJobLocation] = useState('');

  const [validated, setValidated] = useState(false);
  const [jobIdError, setJobIdError] = useState("");
  const [jobLocationError, setJobLocationError] = useState("");
  const { setValue, clearErrors } = useForm(); 
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const [data, setData] = useState(location.state?.data)
  const { jobTypeDetails, loadingg, errorr } = useSelector(
    (state) => state.jobTypeData
  );
  const [locationDetail, setLocationDetail] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    addressComponents: [],
  });

  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
  };


  useEffect(() => {
    if (data) {
      getJobApplied()
      getJobDetails()
      getSavedJob()
    }

  }, [])

  useEffect(() => {
    // Initialize the autocomplete functionality
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      WorkRef.current,
      optionss
    );

    // Listener for place change when a location is selected
    const handlePlaceChanged = () => {
      const place = autoCompleteRef.current.getPlace();

      // Check if place is valid and has geometry data
      if (place && place.geometry) {

        // Extract location details
        const locationDetails = {
          name: place.name,
          address: place.formatted_address,
          latitude: place.geometry.location.lat(),
          longitude: place.geometry.location.lng(),
          addressComponents: place.address_components,
        };

        // Extract city from address components
        // const city = locationDetails.addressComponents.find((component) =>
        //   component.types.includes("locality")
        // )?.long_name;


        // Update state for job location
        setJobLocation(locationDetails?.name);
        setLocationDetail(locationDetails?.name);

        // Update form fields with address components
        const len = locationDetails?.addressComponents?.length;
        setValue("address1", locationDetails?.addressComponents[1]?.long_name);
        setValue("postal_code", locationDetails?.addressComponents[len - 1]?.long_name);
        setValue("country", locationDetails?.addressComponents[len - 2]?.long_name);
        setValue("state", locationDetails?.addressComponents[len - 3]?.long_name);

        // Clear any errors in the form
        clearErrors("address1");
        clearErrors("postal_code");
        clearErrors("country");
        clearErrors("state");
      } else {
        console.log("No details available for the selected place.");
      }
    };

    // Add event listener for place changes
    // const listener = autoCompleteRef.current.addListener("place_changed", handlePlaceChanged);

    // // Cleanup function to remove event listener when the component unmounts or dependencies change
    // return () => {
    //   window.google.maps.event.removeListener(listener);
    // };

    const listener = autoCompleteRef.current.addListener("place_changed", handlePlaceChanged);

    // Cleanup function
    return () => {
      window.google.maps.event.removeListener(listener);
    };
  }, [optionss, setValue, clearErrors]);


  const getJobAlert = async (jobKeyword) => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_ALERT_TITLES + `?job_keyword=${jobKeyword}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        const jobsTitle = response.data.data
        // toast.success("Photo Uploaded!");

        setJobTitles(jobsTitle);

      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
        // setjobs(response.data.data);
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

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails.find((job) => job.id == id);

    return jobType ? jobType.job_type : 'Job Type Not Found';
  };

  const getJobDetails = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_DETAIL + `?job_id=${data.id}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setJobDetail(response.data.data)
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

  const getJobApplied = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + USER_APPLIED_JOB + `?job_id=${data.id}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setJobAppliedDetail(response.data.data)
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
  const getSavedJob = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_SAVE_JOB + `?job_id=${data.id}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setIsSaved(response.data.data)
      } else if (response.data.code === 403 && response.data.status === false) {
        setIsSaved(response.data.data)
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
  const savedJobDetails = async () => {
    setIsLoading(true);
    const job_id = data.id
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(BASE_URL + SAVE_JOB, { job_id: job_id }, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        getSavedJob()
        toast.success(response.data.message)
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


  const validateAndSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setValidated(true);

    // Check if the form is valid
    if (form.checkValidity()) {
      handleShow();
      getJobAlert(jobKeyword);
    } else {
    }
  };

  const handleJobLocationClick = (e) => {
    setJobLocation(e.target.value);
    // Clear validation error when clicked
    setJobLocationError("");
  };
  const validateForm = () => {
    let isValid = true;
    // Clear previous error messages
    setJobIdError("");
    setJobLocationError("");

    // Validate Job Title
    if (!jobId) {
      setJobIdError("Job title is required");
      isValid = false;
    }

    // Validate Job Location
    if (!jobLocation) {
      setJobLocationError("Job location is required");
      isValid = false;
    }

    return isValid;
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    // Perform validation before submitting
    if (validateForm()) {
      submitJobAlert();
    }
  };

  const handleJobIdChange = (e) => {
    setJobID(e.target.value);
    // Clear validation error on change
    if (e.target.value) {
      setJobIdError("");
    }
  };

  const submitJobAlert = async (data) => {

    const formData = new FormData();
    formData.append("location", jobLocation);
    formData.append("job_title_id", jobId)
    // formData.append("tags", JSON.stringify(tags))
    // formData.append("audience", JSON.stringify(audience))

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      };

      const response = await axios.post(
        BASE_URL + CREATE_JOB_ALERT, formData, { headers }
      );

      if (response.data.code === 200 && response.data.status === true) {
        setIsLoading(false);
        toast.success(response.data.message);
        handleClose();
        // setJobKeyword('');
      }
    } catch (error) {
      setIsLoading(false);
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  return (
    <>
      <Header_JS />
      <div className="container job-manage-employee">
        <div className="row row-gap-3">
          <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box  padd-comn">
                <div className="profile-img">
                  <h3 className="create-jobkey-head">Create Job Alert</h3>
                  <h6 className="create-jobkey-text">
                    Create a job alert now and never miss a job
                  </h6>
                  <div className="">
                    {/* <Form
                      onSubmit={(e) => {
                        e.preventDefault(); // Prevent page reload
                        handleShow();
                        getJobAlert(jobKeyword); // Call your job alert function
                      }}
                    > */}
                    <Form onSubmit={validateAndSubmit} noValidate>

                      <Form.Group controlId="formGridEmail" className="comn-class-inputs mb-4">
                        <Form.Control
                          type="text"
                          placeholder="Enter Job Keyword"
                          value={jobKeyword}
                          onChange={(e) => setJobKeyword(e.target.value)}
                          required
                          minLength={3}
                          isInvalid={validated && (!jobKeyword || jobKeyword.length < 3)}
                        />
                        <Form.Control.Feedback type="invalid">
                          {jobKeyword === ""
                            ? "This field is required."
                            : "Job Keyword must be at least 3 characters long."}
                        </Form.Control.Feedback>
                      </Form.Group>

                      <Button
                        className="main_btn profile_setup_bottom_btn justify-content-center w-100 mw-100 mt-0"
                        type="submit"
                      >
                        Create Job Alert
                      </Button>
                    </Form>
                    <Modal show={show} onHide={handleClose} centered className="custm-modal">
                      <Modal.Body>
                        <div className="inner-modal-create-job">
                          <h2>Create job alert</h2>
                          <Row>
                            <Col md={12}>
                              <Form.Group controlId="formGridEmail" className="comn-class-inputs">
                                <Form.Label>Job title*</Form.Label>
                                <Col md={12}>
                                  <Form.Group className="cst_input_formGroup">
                                    <Form.Label className="label-clas-comon"></Form.Label>
                                    <Form.Select
                                      value={jobId}
                                      // onChange={(e) => setJobID(e.target.value)}
                                      onChange={handleJobIdChange}

                                    >
                                      <option value="">Select</option>
                                      {jobTitles && jobTitles?.length > 0 ? (
                                        jobTitles.map((item, key) => (
                                          <option key={key} value={item?.id}>
                                            {item?.job_type}
                                          </option>
                                        ))
                                      ) : (
                                        <option value="" disabled>
                                          No job titles available
                                        </option>
                                      )}
                                    </Form.Select>
                                    {jobIdError && <Form.Text className="text-danger error">{jobIdError}</Form.Text>}

                                  </Form.Group>
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col md={12}>
                              <Form.Group controlId="formGridPassword" className="comn-class-inputs">
                                <Form.Label>Job Location*</Form.Label>
                                <Form.Control
                                  type="text"
                                  className="input-comn-cls"
                                  placeholder="Enter Location"
                                  ref={WorkRef}
                                  value={WorkRef.name}
                                  // onClick={(e) => setJobLocation(e.target.value)}
                                  onClick={handleJobLocationClick}  // Triggering onClick here

                                  onFocus={() => autoCompleteRef.current.setBounds(new window.google.maps.LatLngBounds())} // Optional: Set bounds if needed

                                />
                                {jobLocationError && <Form.Text className="text-danger error">{jobLocationError}</Form.Text>}
                                <Form.Text id="passwordHelpBlock" muted>
                                  {/* Lorem Ipsum is simply dummy text of the printing and typesetting industry */}
                                </Form.Text>
                              </Form.Group>
                            </Col>
                          </Row>
                          <Button
                            className="main_btn profile_setup_bottom_btn mt-0"
                            type="button"
                            // onClick={(e) => {
                            //   e.preventDefault(); // Prevent page refresh
                            //   submitJobAlert(); // Manually call your submit function
                            // }}
                            onClick={handleSubmit}

                          >
                            Create Job Alert
                          </Button>
                        </div>
                      </Modal.Body>
                    </Modal>


                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-9">

            <div className="">
              <div className="comm_form_border_box padd-custm-main">
                <div className="inner-my-profile d-flex justify-content-between">
                  <div className="my-profile-left d-flex">
                    <div className="profile-pic mb-0">

                      <figure className="profile-img-edit">
                        <img src={rpo} alt="" />
                      </figure>
                    </div>
                    <div className="name-deginaton">
                      <h3>{getJobTypeNameById(jobDetail?.job_title)}</h3>
                      <p>  {jobDetail?.skills && jobDetail.skills.map((skill, key) => skill.label).join(', ')}</p>
                      <div className="d-flex gap-4 two_btns_combo">
                        {jobAppliedDetail?.status ?
                          <Button
                            className="main_btn profile_setup_bottom_btn mt-0" style={{ textTransform: 'capitalize' }}
                            type="submit" disabled>
                            {jobAppliedDetail?.status}
                          </Button> :
                          <Button
                            className="main_btn profile_setup_bottom_btn mt-0"
                            type="submit" onClick={() => navigate('/jobseeker/upload-resume', { state: { data: jobDetail } })}  >
                            Apply now
                          </Button>
                        }
                        {isSaved?.is_saved ? <Button
                          className="seconday_btn mt-0"
                          type="submit"
                          onClick={() => savedJobDetails()}
                        >
                          Saved
                        </Button> :

                          <Button
                            className="seconday_btn mt-0"
                            type="submit"
                            onClick={() => savedJobDetails()}
                          >
                            Save Job
                          </Button>
                        }
                      </div>
                    </div>



                  </div>
                  <div className="occupation-al">
                    <div className="first-occup d-flex">

                      <h6>Requirement</h6>
                      <p>{getJobTypeNameById(jobDetail?.job_title)}</p>

                    </div>
                    <div className="first-occup d-flex">

                      <h6>Company</h6>
                      <p>{jobDetail?.company_name}</p>

                    </div>
                    <div className="first-occup d-flex">

                      <h6>Address</h6>
                      <p>{jobDetail?.location}</p>

                    </div>
                    <div className="first-occup d-flex">

                      <h6>Job Posted</h6>
                      <p>{jobDetail?.job_type}</p>

                    </div>

                  </div>

                </div>

              </div>

              <div className="about-job-head-pumb pt-0 pb-0">
                <h3>About the job</h3>
              </div>
              <div className="comm_form_border_box padd-custm-main mt-4">
                <div className="profesion-summery">
                  <h5>Job Description</h5>
                  <p>{jobDetail?.description}</p>
                </div>
              </div>
              <div className="comm_form_border_box padd-custm-main mt-4">
                <div className="profesion-summery">
                  <h5>Skills/Experience :</h5>
                  <ul>
                    {jobDetail?.responsibilities && jobDetail.responsibilities.map((responsibility, key) =>
                      <li>
                        {responsibility.responsibility}
                      </li>

                    )}


                  </ul>
                </div>
              </div>

              <div className="comm_form_border_box padd-custm-main mt-4">
                <div className="profesion-summery">
                  <h5>Benefits:</h5>
                  <ul>
                    {jobDetail?.benefits && jobDetail.benefits.map((benefit, key) =>
                      <li>
                        {benefit.benefit}
                      </li>

                    )}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div >
      <Footer />

    </>
  )
}

export default JobDetails