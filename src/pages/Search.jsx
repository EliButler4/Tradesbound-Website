import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import Header_js from "../components/Job_Seeker/Header_JS";
import Header_emp from "../components/Employer/Header_Emp";
import pofilelogo from "../Assets/Images/profile-logo.png";
import likeamin from "../Assets/Images/Frame (8).svg";
import share from "../Assets/Images/Vector (5).png";
import comment from "../Assets/Images/Frame (9).svg";
import postimg from "../Assets/Images/Placeholder image.png";
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import { RiVideoFill } from "react-icons/ri";
import { FaTag } from "react-icons/fa6";
import { PiUsersFill } from "react-icons/pi";
import { ImProfile } from "react-icons/im";
import { IoChevronDownOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa6";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import card_img from "../Assets/Images/image_cs.png";
import { TbBriefcaseFilled } from "react-icons/tb";
import { CiSearch } from "react-icons/ci";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ACCEPT_CONNECTION_REQUEST, BASE_URL, GET_INDUSTRIES_LISTINGS, GET_JOB_LISTING, GET_JOB_TYPE_LISTINGS, GET_SEARCH, JOIN_GROUP, REMOVE_CONNECTION_REQUEST, SEND_CONNECTION_REQUEST } from "../API";
import { toast } from "react-toastify";
import axios from "axios";
import { useForm } from "react-hook-form";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from 'react-redux';
import dummyImage from "../Assets/Images/Vector (4).svg"

function Search() {

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('search'); // This will give you the search query from the URL
  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const { userDetails, loginData } = useSelector((state) => state.data);



  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  let token = localStorage.getItem('token')
  const [searchData, setSearchData] = useState();
  const [jobTypeIndustryList, setjobTypeIndusrtryList] = useState();
  const [jobTypeIndustryList2, setjobTypeIndusrtryList2] = useState();
  const [industry, setIndustry] = useState('');
  const [industry2, setIndustry2] = useState('');
  const [industryList, setIndustryList] = useState();
  const [industryList2, setIndustryList2] = useState();
  const [company, setCompany] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');

  const [jobType, setJobType] = useState('');
  const [jobType2, setJobType2] = useState('');
  const [totalPages, setTotalPages] = useState(0);
  const ITEMS_PER_PAGE = 9
  const [currentPage, setCurrentPage] = useState(1);
  const [jobs, setjobs] = useState([]);
  const [experience, setExperience] = useState('')
  const [jobTypeList, setjobTypeList] = useState([]);
  const autoCompleteRef = useRef(null);
  const autoCompleteRef2 = useRef(null);
  const WorkRef = useRef();
  const WorkRef2 = useRef();

  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
  };
  const [jobLocation, setJobLocation] = useState('');
  const [jobLocation2, setJobLocation2] = useState('');
  const [locationDetail, setLocationDetail] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    addressComponents: [],
  });

  const handleJobLocationClick = (e) => {
    setJobLocation(e.target.value);
  };
  const handleJobLocationClick2 = (e) => {
    setJobLocation2(e.target.value);
  };

  const resetButtonHandler = () => {
    setjobTypeIndusrtryList();
    setjobTypeIndusrtryList2();
    setIndustry('');
    setIndustry2('');
    setIndustryList();
    setIndustryList2();
    setCompany('');
    setExperienceLevel('');
    setJobType('');
    setJobType2('');
    setjobTypeList([]);

    getIndustryJobTypes()
    getIndustries();
    getJobTypes()
    getJobs();
  }

  const { setValue, clearErrors } = useForm(); // assuming you're using React Hook Form



  useEffect(() => {
    getSearch()
  }, [searchQuery, industry, industry2, company, experienceLevel, jobType, jobType2, jobLocation, jobLocation2]);

  useEffect(() => {
    getIndustryJobTypes()
    getIndustries();
    getJobTypes()
    getJobs();
  }, [])


  useEffect(() => {
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      WorkRef.current,
      optionss
    );

    autoCompleteRef2.current = new window.google.maps.places.Autocomplete(
      WorkRef2.current,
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

        // Update state for job location
        setJobLocation(locationDetails?.name);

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
    const handlePlaceChanged2 = () => {
      const place = autoCompleteRef2.current.getPlace();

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


        // Update state for job location
        setJobLocation2(locationDetails?.name);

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

    const listener = autoCompleteRef.current.addListener("place_changed", handlePlaceChanged);
    const listener2 = autoCompleteRef2.current.addListener("place_changed", handlePlaceChanged2);

    // Cleanup function
    return () => {
      window.google.maps.event.removeListener(listener);
      window.google.maps.event.removeListener(listener2);
    };
  }, [optionss, setValue, clearErrors]);

  // useEffect(() => {
  const getSearch = async (industry_id) => {

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_SEARCH + `?search=${searchQuery}&experience_level=${experienceLevel}&company_size=${company}&job_type=${jobType}&industry_id=${industry}&location=${jobLocation}&people_location=${jobLocation2}&people_industry_id=${industry2}&people_designation_id=${jobType2}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setSearchData(response.data.data);


      } else if (response.data.code === 403 && response.data.status === false) {
        setSearchData(response.data.data);
        toast.error(response.data.error);

      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description;
          toast.error(errorMessage);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };
  //   getSearch();
  // }, [searchQuery]);

  const getJobTypes = async () => {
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
            error.response.data.error_description;
          toast.error(errorMessage);
        }
      }
    }
  };

  const sendConnectionRequest = async (id, name) => {
    
    const formData = new FormData();

    formData.append('connection_id', id)

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + SEND_CONNECTION_REQUEST, formData, { headers });


      if (response.data.code === 200 && response.data.status === true) {
        getSearch();
        toast.success(`Connection request sent`)
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      }

    } finally {
      setIsLoading(false);
    }
  }

  const reqAcceptHandler = async (id) => {

    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };


      const response = await axios.post(BASE_URL + ACCEPT_CONNECTION_REQUEST, formData, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        getSearch();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      }

    } finally {
      setIsLoading(false);
    }
  }


  const reqRejectHandler = async (id) => {
    ;
    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + REMOVE_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        getSearch();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      }

    } finally {
      setIsLoading(false);
    }
  }

  const removeConnectionHandler = async (id) => {

    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + REMOVE_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        getSearch();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      }

    } finally {
      setIsLoading(false);
    }
  }


  const getIndustryJobTypes = async (industry_id) => {
    // setIsLoading(true);

    if (!industry_id) {
      setjobTypeIndusrtryList()
      return
    }
    ;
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
        setjobTypeIndusrtryList2(response.data.data);


      } else if (response.data.code === 403 && response.data.status === false) {
        setjobTypeIndusrtryList(response.data.data);
        // toast.error(response.data.error);

      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description;
          // toast.error(errorMessage);
        }
      }
    }
    finally {
      setIsLoading(false);
    }
  };

  const getJobs = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_LISTING + `?industry_id=${industry}&job_type=${jobType}&experience_level=${experience}&company_size=${company}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        const jobs = response.data.data
        setTotalPages(Math.ceil(jobs.length / ITEMS_PER_PAGE));
        const indexOfLastJob = currentPage * ITEMS_PER_PAGE;
        const indexOfFirstJob = indexOfLastJob - ITEMS_PER_PAGE;
        const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
        setjobs(currentJobs);

      } else if (response.data.code === 403 && response.data.status === false) {
        // toast.error(response.data.error);
        setjobs(response.data.data);
      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description;
          // toast.error(errorMessage);
        }
      }
    }
  };

  const getIndustries = async () => {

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
        setIndustryList2(response.data.data);

      } else if (response.data.code === 403 && response.data.status === false) {
        setIndustryList(response.data.data);
        setIndustryList2(response.data.data);
        // toast.error(response.data.error);
      }
    } catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage =
            error.response.data.error_description;
          // toast.error(errorMessage);
        }
      }
    }
  };

  const joinGroup = async (id, name) => {
      
    const formData = new FormData();
    formData.append('group_id', id)

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + JOIN_GROUP, formData, { headers });


      if (response.data.code === 200 && response.data.status === true) {
        getSearch();
        toast.success('Group joined successfully');
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      }

    } finally {
      setIsLoading(false);
    }
  }








  return (
    <>
      {/* <Header /> */}
      {userDetails ?
        (
          <Header_js />
        )
        :
        (
          <Header_emp />
        )
      }
      <Loader isLoading={isLoading} />

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-12">

            {/* <div className="search-main-page mb-4">
                            <div className="search-main-head ">
                                <Form.Control
                                    type="text"
                                    placeholder="Search for anything..."
                                    className="search-any-thing inner-search-main-page"
                                />
                                <CiSearch />
                            </div>

                        </div> */}

            <div className="comm_form_border_box connection_tabs_wrap mb-4">
              <nav>
                <div className="nav nav-tabs connection_tabs" id="nav-tab" role="tablist">
                  {
                    loginData?.type == 1 &&
                    <button
                      className="nav-link active"
                      id="nav-home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#nav-home"
                      type="button"
                      role="tab"
                      aria-controls="nav-home"
                      aria-selected="true"
                      onClick={() => resetButtonHandler()}
                    >
                      Jobs
                    </button>
                  }

                  <button
                    className={`nav-link${loginData?.type != 1 ? ' active' : ''}`}
                    id="nav-profile-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-profile"
                    type="button"
                    role="tab"
                    aria-controls="nav-profile"
                    aria-selected={`${loginData?.type == 1 ? 'true' : 'false'}`}
                    onClick={() => resetButtonHandler()}
                  >
                    Peoples
                  </button>
                  <button
                    className="nav-link"
                    id="Groups-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#Groups"
                    type="button"
                    role="tab"
                    aria-controls="Groups"
                    aria-selected="false"
                    onClick={() => resetButtonHandler()}
                  >
                    Groups
                  </button>
                </div>
              </nav>
            </div>

            <div className=" padd-custm-main mt-4">
              <div class="tab-content" id="nav-tabContent">
                <div
                  class="tab-pane fade show active"
                  id="nav-home"
                  role="tabpanel"
                  aria-labelledby="nav-home-tab"
                  tabindex="0"
                >

                  {loginData?.type == 1 &&
                    <div className="comm_form_border_box padd-custm-main mb-4">
                        <Form.Control
                          type="text"
                          className="input-comn-cls mb-4"
                          placeholder="Enter Location"
                          ref={WorkRef}
                          value={WorkRef.name}
                          onClick={handleJobLocationClick}
                          onFocus={() => autoCompleteRef.current.setBounds(new window.google.maps.LatLngBounds())} 
                        />

                      <div className="inner-select-amin d-flex">
                        <Form.Select
                          className="select-comn-connec"
                          aria-label="Default select example"
                          onChange={(event) => { setJobType(event.target.value) }}
                        >
                          <option value="">Job Type</option>
                          {jobTypeIndustryList && jobTypeIndustryList.length > 0 ? (
                            jobTypeIndustryList.map((item, key) => (
                              <option value={item.id}>{item.job_type}</option>
                            ))
                          ) : (
                            <></>
                          )}
                          <option value="Full-Time">Full-Time</option>
                          <option value="Part-Time">Part-Time</option>
                          <option value="Remote">Remote</option>
                          <option value="Hybrid">Hybrid</option>
                        </Form.Select>
                        {/* <Form.Select
                        className="select-comn-connec"
                        aria-label="Default select example"
                      >
                        <option>location</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select> */}
                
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
                            <h4>dssdds</h4>
                          )}
                        </Form.Select>
                        <Form.Select
                          className="select-comn-connec"
                          aria-label="Default select example"
                          onChange={(event) => { setExperienceLevel(event.target.value) }}

                        >
                          <option value="">Experience Level</option>
                          <option value="No-Experience">No-Experience</option>
                          <option value="Entry-Level">Entry-Level</option>
                          <option value="Mid-Level">Mid-Level</option>
                          <option value="High-Level">High-Level</option>
                        </Form.Select>
                        <Form.Select
                          className="select-comn-connec"
                          aria-label="Default select example"
                          onChange={(event) => { setCompany(event.target.value) }}
                        >
                          <option value="">Company Size</option>
                          <option value="small">Small(1-50)</option>
                          <option value="medium">Medium(50-200)</option>
                          <option value="large">Large(200+)</option>
                        </Form.Select>


                      </div>
                    </div>
                  }
                  {
                    loginData?.type == 1 &&
                    (searchData && searchData?.jobs?.length > 0 ?
                      (
                        searchData?.jobs.map((jobs, index) => {
                          return (
                            <div className="job-plumb-upper ">
                              <div className="my-profile-exp d-flex">
                                <TbBriefcaseFilled />
                                <div className="right-name">
                                  <h4>{jobs?.company_name}</h4>
                                  <div className="pres-year">
                                    <h6>{jobs?.location}</h6>
                                  </div>
                                  <p className='numb-disc-plum'>{jobs?.description}</p>
                                  <div className="numb-application">

                                    <Button
                                      className="main_btn profile_setup_bottom_btn mt-0"
                                      type="submit" onClick={() => navigate('/jobseeker/job-details', { state: { data: jobs, jobTypeList: jobTypeList } })}
                                    >
                                      View Details
                                    </Button>

                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                        })
                      )
                      :
                      (
                        <h5 className="text-center no-job-text" >No Job Found!!!</h5>
                      )
                    )
                  }


                </div>
                <div
                  class={`tab-pane fade ${loginData?.type != 1 && 'show active'}`}
                  id="nav-profile"
                  role="tabpanel"
                  aria-labelledby="nav-profile-tab"
                  tabindex="0"
                >
                  <div className="comm_form_border_box padd-custm-main mb-4">
                    <div className="inner-select-amin d-flex">
                    <Form.Control
                        type="text"
                        className="input-comn-cls"
                        placeholder="Enter Location"
                        ref={WorkRef2}
                        value={WorkRef2.name}
                        onClick={handleJobLocationClick2}

                        onFocus={() => autoCompleteRef2.current.setBounds(new window.google.maps.LatLngBounds())} // Optional: Set bounds if needed
                      />
                      <Form.Select
                        className="select-comn-connec"
                        aria-label="Default select example"
                        onChange={(event) => { getIndustryJobTypes(event.target.value); setIndustry2(event.target.value); setjobTypeIndusrtryList() }}>
                        <option value="">Industry</option>
                        {industryList2 && industryList2.length > 0 ? (
                          industryList2.map((item, key) => (
                            <option key={key} value={item.id}>{item.name}</option>
                          ))
                        ) : (
                          <h4>No Industry Found</h4>
                        )}
                      </Form.Select>
                

                      <Form.Select
                        className="select-comn-connec"
                        aria-label="Default select example"
                        onChange={(event) => { setJobType2(event.target.value) }}
                      >
                        <option value="">Job Title</option>
                        {jobTypeIndustryList2 && jobTypeIndustryList2.length > 0 ? (
                          jobTypeIndustryList2.map((item, key) => (
                            <option value={item.id}>{item.job_type}</option>
                          ))
                        ) : (
                          <></>
                        )}
                      </Form.Select>

                    </div>
                  </div>
                  {searchData && searchData?.peoples?.length > 0 ?
                    (
                      searchData?.peoples.map((people, id) => {
                        return (
                          <div className="job-plumb-upper">
                            <div className="my-profile-exp d-flex">
                              {people?.user_details || people?.employee_details ?
                                (<div className="rpofile-search-new" onClick={() => navigate(`${loginData?.type == 1 ? '/view-profile' : '/view-profileemp'}`, { state: { profile: people } })} style={{ cursor: 'pointer' }}>
                                  <figure>
                                    <img src={people?.user_details?.image || people?.employee_details?.image || dummyImage} alt="" />
                                  </figure>
                                </div>)
                                :
                                (<div className="rpofile-search-new">
                                  <figure>
                                    <img src={pofilelogo} alt="" />
                                  </figure>
                                </div>)
                              }

                              <div className="right-name">
                                <div onClick={() => navigate(`${loginData?.type == 1 ? '/view-profile' : '/view-profileemp'}`, { state: { profile: people } })} style={{ cursor: 'pointer' }}>
                                  <h4>{people?.user_details?.name || people?.employee_details?.company_name}</h4>
                                  <div className="pres-year">
                                    <h6>{people?.user_details?.location || people?.employee_details?.headquarter_location}</h6>
                                  </div>
                                </div>
                                {/* <p className='numb-disc-plum'>sssssssssssss</p> */}
                                <div className="d-flex gap-4 two_btns_combo">

                                  {people?.is_connected && people.is_connected !== null ?

                                    (people?.user_details?.user_id || people?.employee_details?.user_id) !== people?.is_connected.connection_id && people?.is_connected?.status === 'pending' ?
                                      (<>
                                        <Button className="comm_inner_form_btn card_btn search_btn" type="submit" onClick={() => reqAcceptHandler(people?.is_connected.id)}>Accept</Button>
                                        <Button className="comm_inner_form_btn card_btn search_btn" type="submit" onClick={() => reqRejectHandler(people?.is_connected.id)}>Reject</Button>
                                      </>
                                      )
                                      :
                                      (people?.is_connected.status === 'pending' ?
                                        (<Button className="comm_inner_form_btn card_btn search_btn" type="submit" disabled>Pending</Button>)
                                        :
                                        (
                                          <>
                                            <Button className="comm_inner_form_btn card_btn search_btn" type="submit"
                                              onClick={() => navigate(loginData?.type == 1 ? '/jobseeker/chats' : '/employer/chats')}
                                            >Message</Button>
                                            <Button className="comm_inner_form_btn card_btn search_btn" type="submit" onClick={() => removeConnectionHandler(people?.is_connected.id)}>Unfollow</Button>
                                          </>
                                        )
                                      ) : (<Button className="comm_inner_form_btn card_btn search_btn" onClick={() => sendConnectionRequest(people?.id)}>Follow</Button>)
                                  }


                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })
                    )
                    :
                    (
                      <h5 className="text-center no-job-text">No People Found</h5>
                    )
                  }


                </div>

                <div
                  class="tab-pane fade"
                  id="Groups"
                  role="tabpanel"
                  aria-labelledby="Groups-tab"
                  tabindex="0"
                >
                  {searchData && searchData?.groups?.length > 0 ?
                    (
                      searchData?.groups.map((group, indx) => {
                        const isMember = group.groupUsersDetails.some(user => user.user_id === loginData?.id);

                        return (
                          <div className="job-plumb-upper">
                            <div className="my-profile-exp d-flex">
                              <div className="rpofile-search-new">
                                <figure>
                                  <img src={pofilelogo} alt="" />
                                </figure>
                              </div>
                              <div className="right-name">
                                <h4>{group?.name}</h4>
                                <div className="pres-year">
                                  <h6>California, USA</h6>
                                </div>
                                <p className='numb-disc-plum'>{group?.description}</p>
                                <div className="d-flex gap-4 two_btns_combo">

                                  {
                                    (loginData?.id === group?.user_id || isMember) ?
                                      <Button onClick={() => navigate(loginData?.type == 1 ? '/jobseeker/chats' : '/employer/chats')}
                                        className="seconday_btn mt-0 search_btn"
                                      >
                                        Message
                                      </Button>
                                      :
                                      <Button
                                        className="main_btn search_btn profile_setup_bottom_btn mt-0"
                                        type="submit"
                                        onClick={() => joinGroup(group?.id)}
                                      >
                                        Join
                                      </Button>


                                  }
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })
                    )
                    : (
                      <h5 className="text-center no-job-text">No Groups Found</h5>
                    )
                  }


                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



    </>
  )
}

export default Search