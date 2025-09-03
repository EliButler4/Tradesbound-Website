import React, { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import Header from "./Header_Emp";
import Button from "react-bootstrap/Button";
import { PiUsersFill } from "react-icons/pi";
import { FaUser } from "react-icons/fa6";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import card_img from "../../Assets/Images/image_cs.png";
import Footer from "../Footer";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader";
import { toast } from "react-toastify";
import { ACCEPT_CONNECTION_REQUEST, BASE_URL, GET_CONNECTIONS, GET_EMP_GROUP, GET_GROUP, GET_INDUSTRIES_LISTINGS, GET_JOB_TYPE_LISTINGS, GET_USER_CONNECTIONS, REMOVE_CONNECTION_REQUEST, SEND_CONNECTION_REQUEST } from "../../API";
import axios from "axios";
import moment from "moment/moment";
import { useSelector } from "react-redux";
import { useLocation } from 'react-router-dom';



function MyConnection_Emp() {
  let token = localStorage.getItem('token')

  const location = useLocation();

  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const [connections, setConnections] = useState('');
  const [industryList, setIndustryList] = useState();
  const [jobTypeIndustryList, setjobTypeIndusrtryList] = useState();
  const [industry, setIndustry] = useState('');
  const [jobType, setJobType] = useState('');
  const { userDetails } = useSelector((state) => state.data);
  const [clickOnConnections, setClickOnConnections] = useState(false);
  const [allConnections, setAllConnections] = useState([]);
  const [allConnectionsLength, setAllConnectionsLength] = useState(0);
  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || "connections");
  const [groupLength, setGroupLength] = useState(0);
  const [group, setGroup] = useState([]);



  const { jobTypeDetails } = useSelector((state) => state.jobTypeData);

  useEffect(() => {
    getConnections();
    allConnectionsHandler();
    // getJobTypeName();
    getIndustries();
    getGroups();
  }, [])

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };


  // const getConnections = async (id = null) => {
  //     setIsLoading(true);
  //     const headers = {
  //         Authorization: `Bearer ${token}`,
  //         "Content-Type": "application/json",
  //     };

  //     try {
  //         let url = BASE_URL + GET_CONNECTIONS;
  //         if (id) { url = `${url}?designation_id=${id}` }

  //         const response = await axios.get(url, { headers });

  //         if (response.data.code === 200 && response.data.status === true) {
  //             const newConnections = response.data.data;
  //             setConnections(newConnections);
  //             setClickOnConnections(false);
  //         } else if (response.data.code === 403 && response.data.status === false) {
  //             setConnections(response.data.data);
  //             toast.error(response.data.error);
  //         }
  //     } catch (error) {
  //         if (error.response && error.response.data) {
  //             const errorMessage = error.response.data.error_description || "An error occurred";
  //             toast.error(errorMessage);
  //         } else {
  //             toast.error("An error occurred");
  //         }
  //     } finally {
  //         setIsLoading(false);
  //     }
  // };


  const getConnections = async (id = null) => {
    if(id == '' || id == null) {
      setIndustry('');
      setJobType('');
      setjobTypeIndusrtryList('');
    }

    setIsLoading(true);
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = BASE_URL + GET_USER_CONNECTIONS;
      if (id) { url = `${url}?designation_id=${id}&industry_id=${industry}` }

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        setClickOnConnections(false);
        setAllConnections(response.data.data);
        setAllConnectionsLength(response.data.data.length);
      } else if (response.data.code === 403 && response.data.status === false) {
        setConnections(response.data.data);
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };
  const sendConnectionRequest = async (id, name) => {
    setIsLoading(true);
    const formData = new FormData();

    formData.append('connection_id', id)

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + SEND_CONNECTION_REQUEST, formData, { headers });


      if (response.data.code === 200 && response.data.status === true) {

        toast.success(`You followed ${name}`)
        getConnections();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
        getConnections();
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const getJobTypeName = (jobs) => {
    const job = [
      ...jobs?.filter(job => job.isCurrently === true),
      ...jobs?.filter(job => job.isCurrently === false)
        .sort((a, b) => moment(b.end_date).isBefore(moment(a.end_date)) ? -1 : 1)
    ];
    const jobId = job[0].designation;
    const jobType = jobTypeDetails?.find((job) => job.id == jobId);
    return jobType ? jobType.job_type : '-';

  }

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

  const getGroups = async (id = null) => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = BASE_URL + GET_GROUP;
      // if (id) { url = `${url}?designation_id=${id}` }

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        const newGroup = response.data.data;
        setGroup(newGroup);
        setGroupLength(response.data.data.length);




        // setGroup(newConnections);
        // setClickOnConnections(false);
      } else if (response.data.code === 403 && response.data.status === false) {
        setConnections(response.data.data);
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getIndustryNameById = (id) => {
    const jobType = industryList?.find((job) => job.id == id);
    return jobType ? jobType.name : 'Job Type Not Found';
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
      const response = await axios.get(BASE_URL + GET_JOB_TYPE_LISTINGS + `?industry_id=${industry_id}`, { headers });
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

  const reqAcceptHandler = async (id, name) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + ACCEPT_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(`You Accepted ${name} request`)
        getConnections();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const reqRejectHandler = async (id, name) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + REMOVE_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(`You Rejected ${name} request`)
        getConnections();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const removeConnectionHandler = async (id, name) => {

    setIsLoading(true);
    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + REMOVE_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(`You unfollowed ${name}`)
        getConnections();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const removeConnectionHandler2 = async (id) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append('connection_id', id)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + REMOVE_CONNECTION_REQUEST, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        allConnectionsHandler();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }


  const allConnectionsHandler = async () => {
    try {
      setIsLoading(true);
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.get(BASE_URL + GET_USER_CONNECTIONS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setClickOnConnections(true);
        setAllConnections(response.data.data);
        setAllConnectionsLength(response.data.data.length);
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Loader isLoading={isLoading} />
      <Header />
      <div className="container mt-5">
        <div className="row row-gap-3">
          <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box  padd-custm-main pt-3 p-0">
                <div className="profile-img">
                  <h3 className="padd-comn total-conec"
                  // style={{ cursor: 'pointer' }}
                  //  onClick={() => setClickOnConnections(true)}
                  >
                    total Connections
                    <span>({(allConnectionsLength || 0) + (groupLength) })</span>
                  </h3>

                  <div className="connection-left  border-b">
                    <div className="inner-connec d-flex">
                      <div className="connec-main-icon d-flex">
                        <FaUser />
                        <p
                        // style={{ cursor: 'pointer' }} onClick={() => allConnectionsHandler()}
                        >
                          Connections
                        </p>
                      </div>
                      <h6>{allConnectionsLength || ''}</h6>
                    </div>
                  </div>

                  <div className="connection-left mb-4">
                    <div className="inner-connec d-flex">
                      <div className="connec-main-icon d-flex">
                        <PiUsersFill />
                        <p>groups</p>
                      </div>
                      <h6>{groupLength}</h6>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {
            allConnections ?
              <div className="col-md-9">

                <div className="comm_form_border_box connection_tabs_wrap mb-4">
                  <nav>
                    <div className="nav nav-tabs connection_tabs" id="nav-tab" role="tablist">
                      <button
                        className={`nav-link ${activeTab === "connections" ? "active" : ""}`}
                        id="nav-home-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-home"
                        type="button"
                        role="tab"
                        aria-controls="nav-home"
                        aria-selected={activeTab === "connections"}
                        onClick={() => handleTabClick("connections")}
                      >
                        Connections
                      </button>
                      <button
                        className={`nav-link ${activeTab === 'groups' ? 'active' : ''}`}
                        id="nav-profile-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-profile"
                        type="button"
                        role="tab"
                        aria-controls="nav-profile"
                        aria-selected={activeTab === "groups"}
                        onClick={() => setActiveTab('groups')}
                      >
                        Groups
                      </button>
                    </div>
                  </nav>
                </div>
                {activeTab === "connections" && (

                  <div className="comm_form_border_box padd-custm-main">
                    <div className="inner-select-amin d-flex cst_myconnect_slec_row">
                      <Form.Select
                        className="select-comn-connec"
                        aria-label="Default select example"
                        onChange={(event) => {
                          getIndustryJobTypes(event.target.value);
                          setIndustry(event.target.value);
                          setjobTypeIndusrtryList();
                        }}
                        value={industry}
                        >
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
                        aria-label="Default select example"
                         onChange={(event) => { setJobType(event.target.value) }}
                         value={jobType}
                         >
                        <option value="">Job Type</option>
                        {jobTypeIndustryList && jobTypeIndustryList.length > 0 ? (
                          jobTypeIndustryList.map((item, key) => (
                            <option value={item.id}>{item.job_type}</option>
                          ))
                        ) : (<></>)
                        }
                      </Form.Select>

                      <Button className="main_btn profile_setup_bottom_btn justify-content-center mw-100 mt-0"
                        type="button" onClick={() => { getConnections(jobType) }}>Search</Button>
                      <Button className="main_btn profile_setup_bottom_btn mt-0" type="button" onClick={() => { getConnections('') }}>Reset</Button>
                    </div>
                  </div>
                )}
                <div className="comm_form_border_box padd-custm-main mt-4">
                  <div className="tab-content" id="nav-tabContent">

                    <div className={`tab-pane fade ${activeTab == 'connections' ? 'show active' : ''}`} id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab" tabIndex="0">
                      <p className="comm_card_top_heading">People you are connected with.</p>


                      <Row className="row comm_card_row">
                        {allConnections.length > 0 ? allConnections.map((connection, index) =>
                        { 
                          
                          return(
                          connection?.type === 'employer' &&

                          <Col lg={4} md={6} className="comm_card_col" key={connection.id}>
                            <div className="card">
                              <img src={connection?.employerDetails?.image || card_img} className="card_img" alt="" onClick={() => navigate(`/view-profileemp`, { state: { profile: connection } })} style={{ cursor: 'pointer' }} />
                              <div className="card_content" onClick={() => navigate(`/view-profileemp`, { state: { profile: connection } })} style={{ cursor: 'pointer' }}>
                                <h3 className="title" >{connection?.employerDetails?.company_name}</h3>
                                <h3 className="designation">
                                  {/* {getIndustryNameById(connection?.employerDetails?.industry)}  */}
                                  {getIndustryNameById(connection?.employerDetails?.industry)}
                                </h3>
                                <h3 className="location_txt"> {connection?.employerDetails?.headquarter_location} </h3>
                                <p className="discrp">{connection?.employerDetails?.company_mission}</p>
                              </div>
                              {connection?.status === "accepted" &&
                                (
                                  <>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => navigate('/employer/chats')}>Message</Button>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => removeConnectionHandler2(connection?.id)}>Unfollow</Button>
                                  </>
                                )


                              }
                            </div>
                          </Col>
                        )})
                          :
                          null
                        }

                        {allConnections.length > 0 ? allConnections.map((connection, index) =>
                          connection?.type === 'job_seeker' &&

                          <Col lg={4} md={6} className="comm_card_col" key={connection.id}>
                            <div className="card">
                              <img src={connection?.jobSeekerDetails?.image || card_img} className="card_img" alt="" onClick={() => navigate(`/view-profileemp`, { state: { profile: connection } })} style={{ cursor: 'pointer' }} />
                              <div className="card_content" onClick={() => navigate(`/view-profileemp`, { state: { profile: connection } })} style={{ cursor: 'pointer' }}>
                                <h3 className="title" >{connection?.jobSeekerDetails?.name}</h3>
                                <h3 className="designation">
                                {getJobTypeName(connection?.jobSeekerDetails?.work_experience)} 
                                {/* {getIndustryNameById(connection?.employerDetails?.industry)} */}
                                </h3>
                                <h3 className="location_txt"> {connection?.jobSeekerDetails?.location} </h3>
                                <p className="discrp">{connection?.jobSeekerDetails?.professional_summary}</p>
                              </div>
                              {connection?.status === "accepted" &&
                                (
                                  <>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => navigate('/employer/chats')}>Message</Button>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => removeConnectionHandler2(connection?.id)}>Unfollow</Button>
                                  </>
                                )


                              }
                            </div>
                          </Col>
                        )
                          :
                          <h5 className="chat-amin-all mt-3">No Connections Found</h5>
                        }

                      </Row>
                    </div>
                    <div
                      className={`tab-pane fade ${activeTab == 'groups' ? 'show active' : ''}`}
                      id="nav-profile"
                      role="tabpanel"
                      aria-labelledby="nav-profile-tab"
                      tabIndex="0"
                    >
                      <p className="comm_card_top_heading">Groups you are connected with.</p>
                      <Row className="row comm_card_row">
                        {group.length > 0 ? group.map((groups, index) => (

                          <Col lg={4} md={6} className="comm_card_col">
                            <div className="card">
                              <img src={card_img} className="card_img" alt="" />
                              <div className="card_content">
                                <h3 className="title"> {groups?.name} </h3>
                                <h3 className="designation"> {groups?.group_users?.length} members </h3>
                                <h3 className="location_txt"> California, USA </h3>
                                <p className="discrp">
                                  {groups?.description}
                                </p>
                                <Button
                                  className="comm_inner_form_btn card_btn"
                                  onClick={() => navigate('/employer/chats')}
                                  type="submit"
                                >
                                  message
                                </Button>
                              </div>
                            </div>
                          </Col>
                        )) : <h5>No Groups Found</h5>}

                      </Row>
                    </div>
                  </div>
                </div>
              </div>
              :
              null
          }
        </div>
      </div>
      <Footer />
    </>
  );
}

export default MyConnection_Emp;
