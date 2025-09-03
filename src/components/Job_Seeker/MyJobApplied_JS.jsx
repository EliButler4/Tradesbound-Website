import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Header_JS from '../../components/Job_Seeker/Header_JS'
import pofilelogo from "../../Assets/Images/profile-logo.png";
import likeamin from "../../Assets/Images/Frame (8).svg";
import share from "../../Assets/Images/Vector (5).png";
import comment from "../../Assets/Images/Frame (9).svg";
import postimg from "../../Assets/Images/Placeholder image.png";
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
import card_img from "../../Assets/Images/image_cs.png";
import { TbBriefcaseFilled } from "react-icons/tb";
import { toast } from "react-toastify";
import axios from "axios";
import { BASE_URL, GET_APPLIED_JOBS, GET_JOB_TYPE_LISTINGS, GET_SAVED_JOBS_LISTINGS, USER_APPLIED_JOB } from "../../API";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Footer from '../../components/Footer';
function MyJobApplied() {
  let token = localStorage.getItem("token");
  const navigate = useNavigate()
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false);
  const [jobAppliedDetails, setJobAppliedDetails] = useState()
  const [savedJobDetails, setSaveJobDetails] = useState()
  const [jobDetail, setJobDetail] = useState()
  const [data, setData] = useState(location.state?.data)
  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData)
  useEffect(() => {
    getAppliedJobDetails()
    getSavedJobDetails()

  }, [])

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);

    return jobType ? jobType.job_type : 'Job Type Not Found';
  };
  const getAppliedJobDetails = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_APPLIED_JOBS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setJobAppliedDetails(response.data.data);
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
  const getSavedJobDetails = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_SAVED_JOBS_LISTINGS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setSaveJobDetails(response.data.data);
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
  const getJobDetails = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + USER_APPLIED_JOB + `?job_id=${data.id}`, { headers });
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



  return (
    <>
      <Header_JS />
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-12">
            <div className="comm_form_border_box connection_tabs_wrap mb-4">
              <nav>
                <div className="nav nav-tabs connection_tabs" id="nav-tab" role="tablist">
                  <button
                    className="nav-link active"
                    id="nav-home-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-home"
                    type="button"
                    role="tab"
                    aria-controls="nav-home"
                    aria-selected="true"
                  >
                    Applied Jobs
                  </button>
                  <button
                    className="nav-link"
                    id="nav-profile-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-profile"
                    type="button"
                    role="tab"
                    aria-controls="nav-profile"
                    aria-selected="false"
                  >
                    Saved Jobs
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
                  {jobAppliedDetails?.length > 0 ? (
                    jobAppliedDetails.map((item, key) => (
                      <div className="job-plumb-upper" style={{ cursor: "pointer" }} onClick={() => navigate('/jobseeker/job-details', { state: { data: item.applied_job_listings } })}>
                        <div className="my-profile-exp d-flex">
                          <TbBriefcaseFilled />
                          <div className="right-name">

                            {/* <h4 >{item.applied_job_listings.job_title}</h4> </a> */}
                            <h4 >{getJobTypeNameById(item.applied_job_listings.job_title)}</h4>

                            <div className="pres-year">
                              <h6>{item.applied_job_listings.location}</h6>
                            </div>
                            <p className='numb-disc-plum'>{item.applied_job_listings.description}</p>
                            <div className="numb-application">
                              <p>
                                Status: <span> {item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
                              </p>


                            </div>
                          </div>


                        </div>


                      </div>
                    ))
                  ) : (
                    <> <p className="text-center no-data" > No Data</p></>
                  )
                  }




                </div>
                <div
                  class="tab-pane fade"
                  id="nav-profile"
                  role="tabpanel"
                  aria-labelledby="nav-profile-tab"
                  tabindex="0"
                >
                  {savedJobDetails?.length > 0 ? (
                    savedJobDetails.map((item, key) => (
                      <div className="job-plumb-upper">
                        <div className="my-profile-exp d-flex">
                          <TbBriefcaseFilled />
                          <div className="right-name">
                            <h4>{getJobTypeNameById(item.saved_job_listings.job_title)}</h4>
                            <div className="pres-year">
                              <h6>{item.saved_job_listings.location}</h6>
                            </div>
                            <p className='numb-disc-plum'>{item.saved_job_listings.description}</p>
                            <div className="numb-application">

                              {item?.get_applied_status?.status ?
                                <Button
                                  className="main_btn profile_setup_bottom_btn mt-0"
                                  type="submit" disabled>
                                  Applied
                                </Button> :
                                <Button
                                  className="main_btn profile_setup_bottom_btn mt-0"
                                  type="submit" onClick={() => navigate('/jobseeker/upload-resume', { state: { data: item.saved_job_listings } })} >
                                  Apply now
                                </Button>
                              }

                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <> <p className="text-center no-data" > No Data</p></>
                  )
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default MyJobApplied