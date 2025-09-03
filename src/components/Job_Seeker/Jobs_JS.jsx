import React, { useState, useEffect, useRef } from "react";
import Form from "react-bootstrap/Form";
import Header_JS from '../../components/Job_Seeker/Header_JS'
import bag from "../../Assets/Images/bag.png";
import Button from "react-bootstrap/Button";
import { Modal, Pagination, Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import { BASE_URL, CREATE_JOB_ALERT, GET_INDUSTRIES_LISTINGS, GET_JOB_ALERT_TITLES, GET_JOB_LISTING, GET_JOB_TYPE_LISTINGS } from "../../API";
import { toast } from "react-toastify";
import axios from "axios";
import Loader from "../Loader";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Footer from '../../components/Footer';
import { useForm } from "react-hook-form";

function Jobs_JS() {
  let token = localStorage.getItem("token");
  const ITEMS_PER_PAGE = 9
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const [industryList, setIndustryList] = useState();
  const [jobTypeIndustryList, setjobTypeIndusrtryList] = useState();
  const [jobTypeList, setjobTypeList] = useState([]);
  const [jobs, setjobs] = useState([]);

  const [industry, setIndustry] = useState('');
  const [jobType, setJobType] = useState('');
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('')
  const [company, setCompany] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData)
  const [show, setShow] = useState(false);
  const [jobTitles, setJobTitles] = useState([])
  const [jobKeyword, setJobKeyword] = useState('')
  const inputRef = useRef();
  const WorkRef = useRef();
  const autoCompleteRef = useRef(null);
  const manualInputRef = useRef(false); // Track whether the input is manual
  const { setValue, clearErrors } = useForm(); // assuming you're using React Hook Form
  const [jobId, setJobID] = useState('');
  const [jobLocation, setJobLocation] = useState('');
  const [locationDetail, setLocationDetail] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    addressComponents: [],
  });
  const [validated, setValidated] = useState(false);
  const [jobIdError, setJobIdError] = useState("");
  const [jobLocationError, setJobLocationError] = useState("");

  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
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
  }, [optionss, setValue, clearErrors]); // Add necessary dependencies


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

  const handleJobLocationClick = (e) => {
    setJobLocation(e.target.value);
    // Clear validation error when clicked
    setJobLocationError("");
  };


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    getIndustries();
    getJobTypes()
  }, []);

  useEffect(() => {
    getJobs()
  }, [currentPage])


  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);
    return jobType ? jobType.job_type : 'Job Type Not Found';
  };
  const getJobs = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_LISTING + `?location=${jobLocation}&industry_id=${industry}&job_type=${jobType}&experience_level=${experience}&company_size=${company}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        const jobs = response.data.data
        setTotalPages(Math.ceil(jobs.length / ITEMS_PER_PAGE));
        const indexOfLastJob = currentPage * ITEMS_PER_PAGE;
        const indexOfFirstJob = indexOfLastJob - ITEMS_PER_PAGE;
        const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
        setjobs(currentJobs);

      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
        setjobs(response.data.data);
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

  const getIndustryJobTypes = async (industry_id) => {
    if (!industry_id) {
      setjobTypeIndusrtryList()
      return
    }
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        BASE_URL +
        GET_JOB_TYPE_LISTINGS +
        `?industry_id=${industry_id}`,
        { headers }
      );
      if (response.data.code === 200 && response.data.status === true) {
        setjobTypeIndusrtryList(response.data.data);


      } else if (response.data.code === 403 && response.data.status === false) {
        setjobTypeIndusrtryList(response.data.data);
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

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  return (
    <>
      <Loader isLoading={isLoading} />
      <Header_JS />
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box padd-comn">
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
            <div className="comm_form_border_box padd-custm-main">
              <div className="inner-select-amin d-flex">
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example"
                  onChange={(event) => { getIndustryJobTypes(event.target.value); setIndustry(event.target.value); setjobTypeIndusrtryList() }}>
                  <option value="">Industry</option>
                  {industryList && industryList.length > 0 ? (
                    industryList.map((item, key) => (
                      <option key={key} value={item.id}>{item.name}</option>
                    ))
                  ) : (
                    <></>
                  )}
                </Form.Select>
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example" onChange={(event) => { setJobType(event.target.value) }}>
                  <option value="">Job Type</option>
                  {jobTypeIndustryList && jobTypeIndustryList.length > 0 ? (
                    jobTypeIndustryList.map((item, key) => (
                      <option value={item.id}>{item.job_type}</option>
                    ))
                  ) : (
                    <></>
                  )}
                </Form.Select>
                <Form.Control
                  type="text"
                  className="input-comn-cls mb-4"
                  placeholder="Enter Location"
                  ref={WorkRef}
                  value={WorkRef.name}
                  onChange={(e)=>setJobLocation(e.target.value)}
                  onClick={handleJobLocationClick}
                  onFocus={() => autoCompleteRef.current.setBounds(new window.google.maps.LatLngBounds())}
                />

                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example">
                  <option>Experience Level</option>
                  <option value="No-Experience">No-Experience</option>
                  <option value="Entry-Level">Entry-Level</option>
                  <option value="Mid-Level">Mid-Level</option>
                  <option value="High-Level">High-Level</option>
                </Form.Select>
                <Form.Select
                  className="select-comn-connec"
                  aria-label="Default select example" onChange={(event) => { setCompany(event.target.value) }}>
                  <option value="">Company Size</option>
                  <option value="small">Small(1-50)</option>
                  <option value="medium">Medium(50-200)</option>
                  <option value="large">Large(200+)</option>
                </Form.Select>
                <Button
                  className="main_btn profile_setup_bottom_btn justify-content-center w-100 mw-100 mt-0"
                  type="button" onClick={() => { getJobs() }}>
                  Search
                </Button>
              </div>

            </div>

            <div className="comm_form_border_box padd-custm-main mt-4">
              <p className="comm_card_top_heading">Showing {jobs.length} Jobs</p>
              <Row className="row comm_card_row">
                {jobs.length > 0 ? (
                  jobs.map((item, key) => (
                    <Col lg={4} md={6} className="comm_card_col" key={key}>
                      <div className="card">
                        <div className="detail-job-bag-img">
                          <img src={bag} alt="" />
                        </div>
                        <div className="card_content">
                          <h3 className="title">{getJobTypeNameById(item.job_title)}</h3>

                          <h3 className="location_txt">{item.location}</h3>
                          <p className="discrp">{item.description}</p>
                          <Button
                            className="comm_inner_form_btn card_btn"
                            onClick={() => navigate('/jobseeker/job-details', { state: { data: item, jobTypeList: jobTypeList } })}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    </Col>
                  ))
                ) : (
                  <p className="no_data_text">No Data</p>
                )}
              </Row>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="pagination-controls">
        {totalPages > 1 && (
          <div>
            <Button
              className="pagination-btn"
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            {[...Array(totalPages)].map((_, index) => (
              <Button
                key={index}
                className={`pagination-btn ${currentPage === index + 1 ? "active" : ""}`}
                onClick={() => paginate(index + 1)}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              className="pagination-btn"
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div> */}
      <div className='testimonial_pagination text-center'>
        {jobs && jobs.length > 0 ?
          <Pagination>
            <Pagination.First onClick={() => paginate(1)} disabled={currentPage == 1} />
            <Pagination.Prev onClick={() => paginate(Math.max(currentPage - 1, 1))} disabled={currentPage == 1} />
            {Array.from({ length: totalPages }).map((_, index) => (
              <Pagination.Item
                key={index + 1}
                active={index + 1 === currentPage}
                onClick={() => paginate(index + 1)}
              >
                {index + 1}
              </Pagination.Item>
            ))}
            <Pagination.Next onClick={() => paginate(Math.min(currentPage + 1, totalPages))} disabled={currentPage == totalPages} />
            <Pagination.Last onClick={() => paginate(totalPages)} disabled={currentPage == totalPages} />
          </Pagination> : <></>}
      </div>
      <Footer />
    </>
  );
}

export default Jobs_JS;
