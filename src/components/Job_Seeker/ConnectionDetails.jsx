import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import { useLocation, useNavigate } from 'react-router-dom';
import rpo from '../../Assets/Images/hg.png'
import Header_JS from '../../components/Job_Seeker/Header_JS'
import Header_Emp from '../../components/Employer/Header_Emp'
import Button from "react-bootstrap/Button";
import { TbBriefcaseFilled } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa6";
import ribbon from '../../Assets/Images/recommendation 2.svg'
import { HiMiniTrophy } from "react-icons/hi2";
import pofilelogo from '../../Assets/Images/profile-logo.png'
import likeamin from '../../Assets/Images/Frame (8).svg'
import unlikeamin from '../../Assets/Images/Frame.png'
import share_img from '../../Assets/Images/Vector (5).png'
import comment from '../../Assets/Images/Frame (9).svg'
import postimg from '../../Assets/Images/Placeholder image.png'
import moment from "moment/moment";
import { useSelector } from "react-redux";
import { BASE_URL, REMOVE_CONNECTION_REQUEST, SEND_CONNECTION_REQUEST, GET_INDUSTRIES_LISTINGS, GET_SINGLE_CONNECTION_DETAILS, ACCEPT_CONNECTION_REQUEST, GET_USERS_POSTS, GET_POST_LIKE, GET_USER_CONNECTIONS, POST_SHARE } from "../../API";
import axios from "axios";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import parse from 'html-react-parser';
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import { Quill } from 'react-quill';
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { Modal } from 'react-bootstrap';
import { CiSearch } from "react-icons/ci";
import ReactPlayer from "react-player";

const Align = Quill.import("attributors/style/align");
Align.whitelist = ["left", "center", "right", "justify"];
Quill.register(Align, true);

function ConnectionDetails(profile) {
  let token = localStorage.getItem('token');
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const connection = location.state?.profile;
  const { jobTypeDetails } = useSelector((state) => state.jobTypeData);
  const navigate = useNavigate();
  const { userDetails } = useSelector((state) => state.data);
  const [industryList, setIndustryList] = useState();
  const [connectionDetail, setConnectionDetail] = useState();
  const [userPost, setUserPost] = useState([]);
  const [visiblePosts, setVisiblePosts] = useState(3);
  const [isLiked, setIsLiked] = useState(false)
  const user_id = location.state.user_id;
  const type = location.state.type;
  const [shareLink, setShareLink] = useState(null)
  const [show2, setShow2] = useState(false);
  const [searchConnections3, setSearchConnections3] = useState("");
  const [myConnection, setMyConnection] = useState({})
  const [allConnectionsLength, setAllConnectionsLength] = useState(0);
  const [share, setShare] = useState([]);
  const [copiedContent, setCopiedContent] = useState("");

  const { register, handleSubmit, formState: { errors }, control, setValue, setError, trigger, clearErrors } = useForm();

  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const [showMoreStates, setShowMoreStates] = useState(Array(userPost.length).fill(false));


  useEffect(() => {
    window.scrollTo(0, 0)
    getIndustries()
    getConnectionDetail();
    getUserPost();
  }, [])

  const [playingIndex, setPlayingIndex] = useState(null);

  const handlePlay = (index) => {
    setPlayingIndex(index);
  };

  const handlePause = (index) => {
    if (playingIndex === index) {
      setPlayingIndex(null);
    }
  };


  const handleClose2 = () => {
    setShow2(false);
    setSearchConnections3('')
  };

  const handleSearchChange3 = (e) => {
    setSearchConnections3(e.target.value);
  }

  useEffect(() => {
    allConnectionsHandler()
  }, [searchConnections3])

  const allConnectionsHandler = async (id = null) => {
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let url = BASE_URL + GET_USER_CONNECTIONS + `?search_text=${searchConnections3}`;
      if (id) { url = `${url}?designation_id=${id}` }


      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        setMyConnection(response.data.data)
        setAllConnectionsLength(response.data.data.length);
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

  const handleCheckboxShare = (userIdShare, isCheckedShare) => {
    if (isCheckedShare) {
      setShare((prev) => [...prev, userIdShare]);
    } else {
      setShare((prev) => prev.filter((id) => id !== userIdShare));
    }
  };

  const handleCopyUrl = () => {
    // Assuming `shareLink` is the URL you want to copy
    if (shareLink) {
      navigator.clipboard.writeText(shareLink).then(
        () => {
          toast.success("Link copied successfully.")
        },
        (err) => {
          console.error('Failed to copy text: ', err);
        }
      );
    }
  };

  const sharePost = async (data) => {
    const formData = new FormData();
    formData.append("post_link", shareLink);
    formData.append("users", JSON.stringify(share))

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      };

      const response = await axios.post(
        BASE_URL + POST_SHARE, formData, { headers }
      );

      if (response.data.code === 200 && response.data.status === true) {
        setIsLoading(false);
        toast.success("Link Shared Successfully");
        getUserPost();
        setShare([]);
        setCopiedContent('')
        setShareLink(null)
        setShow2(false);
      }
    } catch (error) {
      setIsLoading(false);
      if (error.response && error.response.data) {
        toast.error(error.response.data);
      }
    }
  };

  function parseRelativeTime(relativeTime) {
    const timeParts = relativeTime.split(' ');
    const value = parseInt(timeParts[0], 10);
    const unit = timeParts[1].toLowerCase();

    let timeInMs = 0;
    const now = new Date();

    if (unit.includes('second')) {
      // Convert seconds to milliseconds
      timeInMs = now.getTime() - value * 1000;
    } else if (unit.includes('minute')) {
      // Convert minutes to milliseconds
      timeInMs = now.getTime() - value * 60 * 1000;
    } else if (unit.includes('hour')) {
      // Convert hours to milliseconds
      timeInMs = now.getTime() - value * 60 * 60 * 1000;
    } else if (unit.includes('day')) {
      // Convert days to milliseconds
      timeInMs = now.getTime() - value * 24 * 60 * 60 * 1000;
    } else if (unit.includes('week')) {
      // Convert weeks to milliseconds (7 days in a week)
      timeInMs = now.getTime() - value * 7 * 24 * 60 * 60 * 1000;
    } else if (unit.includes('month')) {
      // Convert months to milliseconds (approximated as 30 days per month)
      timeInMs = now.getTime() - value * 30 * 24 * 60 * 60 * 1000;
    }

    return new Date(timeInMs);
  }

  const toggleShowMore = (index) => {
    const updatedStates = [...showMoreStates];
    updatedStates[index] = !updatedStates[index];
    setShowMoreStates(updatedStates);
  };

  const handleSeeMore = () => {
    setVisiblePosts(prevState => prevState + 3)
  }

  const handleLike = (postss) => {
    const newLikedPosts = postss?.is_liked;
    setIsLiked(newLikedPosts);
    getPostLikes(postss?.id);
  };

  const sendConnectionRequest = async (id) => {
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
        getConnectionDetail();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
        getConnectionDetail();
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

    if (job?.length === 0)
      return null;

    const jobId = job[0]?.designation;
    const jobType = jobTypeDetails?.find((job) => job?.id == jobId);
    return jobType ? jobType?.job_type : '-';
  }

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job?.id === id);

    return jobType ? jobType?.job_type : 'Job Type Not Found';
  }

  const getIndustryNameById = (id) => {
    const jobType = industryList?.find((job) => job.id == id);
    return jobType ? jobType.name : 'Job Type Not Found';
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

        setIndustryList(response?.data?.data);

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



  const getConnectionDetail = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let response;

      if (connection !== undefined) {
        response = await axios.get(BASE_URL + GET_SINGLE_CONNECTION_DETAILS + `?user_id=${connection?.jobSeekerDetails?.user_id || connection?.employerDetails?.user_id || connection?.user_details?.user_id || connection?.employee_details?.user_id}+&type=${connection?.type}`, { headers });
      }
      else {
        response = await axios.get(BASE_URL + GET_SINGLE_CONNECTION_DETAILS + `?user_id=${user_id}+&type=${type}`, { headers });
      }
      if (response.data.code === 200 && response.data.status === true) {
        setConnectionDetail(response?.data?.data)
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

  const removeConnectionHandler = async (id) => {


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
        getConnectionDetail();
        // navigate('/jobseeker/myconnections');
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
        getConnectionDetail();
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
        getConnectionDetail();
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

  const getUserPost = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let response;
      if (connection !== undefined) {
        response = await axios.get(BASE_URL + GET_USERS_POSTS + `?user_id=${connection?.jobSeekerDetails?.user_id || connection?.employerDetails?.user_id || connection?.user_details?.user_id}`, { headers });
      }
      else {
        response = await axios.get(BASE_URL + GET_USERS_POSTS + `?user_id=${user_id}`, { headers });
      }
      if (response.data.code === 200 && response.data.status === true) {
        setUserPost(response?.data?.data)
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

  const getPostLikes = async (postsid) => {
    setIsLoading(true);
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
    try {
      let url = `${BASE_URL}${GET_POST_LIKE}?post_id=${postsid}`;
      // if (id) { url = `${url}?post_id=${id}` }

      const response = await axios.get(url, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        getUserPost();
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
  };

  return (
    <>
      {userDetails ?
        (
          <Header_JS />

        )
        :
        (
          <Header_Emp />
        )
      }
      <div className="container job-manage-employee">
        {
          connectionDetail ?
            (
              <div className="">
                <div className="comm_form_border_box padd-custm-main">
                  <div className="inner-my-profile d-flex justify-content-between">
                    <div className="my-profile-left d-flex">
                      <div className="profile-pic mb-0">

                        <figure className="profile-img-edit">
                          <img src={connectionDetail?.image ? connectionDetail.image : rpo} alt="" />
                        </figure>
                      </div>
                      <div className="name-deginaton">
                        <h3>{connectionDetail?.name || connectionDetail?.company_name}</h3>
                        {(connection?.type === "employer" || type === "employer") ? (
                          <p>{getIndustryNameById(connectionDetail?.industry)}</p>

                        ) : (
                          (connectionDetail?.work_experience ? (
                            <p>{getJobTypeName(connectionDetail?.work_experience)}</p>
                          )
                            :
                            null
                          )
                        )
                        }


                        <div className="d-flex gap-4 two_btns_combo comm_width_auto">
                          {/* {connectionDetail?.user?.is_connected && connectionDetail?.user?.is_connected != null ?
                      (connectionDetail?.user?.is_connected?.status === 'pending' ?

                        (
                          <>
                            <Button className="comm_inner_form_btn card_btn" type="button">Pending</Button>
                            <Button className="comm_inner_form_btn card_btn" type="button" onClick={() => removeConnectionHandler(connectionDetail?.user?.is_connected?.connection_id)}>Cancel Request</Button>
                          </>)
                        :
                        (<>
                          <Button className="main_btn profile_setup_bottom_btn mt-0 unfollow" type="button">Unfollow</Button>
                          <Button className="seconday_btn mt-0" type="button">Message</Button>
                        </>
                        )
                      )
                      :
                      (
                        <>
                          <Button className="main_btn profile_setup_bottom_btn mt-0 unfollow" type="button" onClick={() => sendConnectionRequest(connectionDetail?.id)}>Follow</Button>
                        </>
                      )
                    } */}
                          {(connectionDetail?.user?.is_connected && connectionDetail?.user?.is_connected != null) &&
                            (connectionDetail?.user?.id == connectionDetail?.user?.is_connected?.user_id || connectionDetail?.user?.id == connectionDetail?.user?.is_connected?.connection_id)
                            ?
                            connectionDetail?.user?.is_connected?.status === 'pending' && connectionDetail?.user?.id !== connectionDetail?.user?.is_connected?.connection_id ?
                              (<>
                                <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => reqAcceptHandler(connectionDetail?.user?.is_connected?.id, connectionDetail?.user?.username)}>Accept</Button>
                                <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => reqRejectHandler(connectionDetail?.user?.is_connected?.id, connectionDetail?.user?.username)}>Reject</Button>
                              </>
                              )
                              :
                              (connectionDetail?.user?.is_connected.status !== 'accepted' ?
                                (
                                  <>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" disabled>Pending</Button>
                                    <Button className="comm_inner_form_btn card_btn" type="button" onClick={() => removeConnectionHandler(connectionDetail?.user?.is_connected?.id, connectionDetail?.user?.username)}>Cancel Request</Button>
                                  </>)
                                :
                                (
                                  <>
                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => removeConnectionHandler(connectionDetail?.user?.is_connected.id, connectionDetail?.user?.username)}>Unfollow</Button>

                                    <Button className="comm_inner_form_btn card_btn" type="submit" onClick={() => navigate('/jobseeker/chats')}>Message</Button>
                                  </>
                                )
                              )

                            : (<Button className="comm_inner_form_btn card_btn" onClick={() => sendConnectionRequest(connectionDetail?.user?.id, connectionDetail?.user?.username)}>Follow</Button>)
                          }
                        </div>
                      </div>



                    </div>
                    <div className="occupation-al">
                      <div className="first-occup d-flex">
                        {(connection?.type === "employer" || type === "employer") ? (<>
                          <h6>Services</h6>
                          <p>{getIndustryNameById(connectionDetail?.industry)}</p>
                        </>
                        ) : (
                          (connectionDetail?.work_experience ? (
                            <>
                              <h6>Job Title</h6>
                              <p>{getJobTypeName(connectionDetail?.work_experience)}</p>
                            </>
                          ) : null)
                        )
                        }



                      </div>

                      <div className="first-occup d-flex">

                        <h6>Address</h6>
                        <p>{connectionDetail?.location}  {connectionDetail?.headquarter_location}</p>

                      </div>
                      <div className="first-occup d-flex">
                        {
                          (connection?.type === 'employer' || type === "employer") ? (
                            <h6>Company Size</h6>

                          ) :
                            (
                              <h6>Contact Number</h6>

                            )
                        }
                        <p>{connectionDetail?.phone_number} {connectionDetail?.company_size}</p>

                      </div>
                      <div className="first-occup d-flex">

                        <h6>email address</h6>
                        <p>{connectionDetail?.email || connection?.employee_details?.email}</p>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="comm_form_border_box padd-custm-main mt-4">
                  {(connection?.type === 'employer' || type === "employer") ? (
                    <div className="profesion-summery">

                      <h3>Company Mission</h3>
                      <p>{connectionDetail?.company_mission}</p>
                    </div>
                  ) : (
                    <div className="profesion-summery">
                      <h3>Professional Summary</h3>
                      <p>{connectionDetail?.professional_summary}</p>
                    </div>
                  )}
                </div>



                {(connection?.type === 'employer' || type === "employer") ? (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">

                      <h3>Company Value</h3>
                      <p>{connectionDetail?.company_value}</p>
                    </div>
                  </div>
                ) : (
                  null
                )
                }

                {
                  (connection?.type === 'employer' || type === "employer") ? (
                    <div className="comm_form_border_box padd-custm-main mt-4">
                      <div className="profesion-summery">

                        <h3>Company Culture</h3>
                        <p>{connectionDetail?.company_culture}</p>
                      </div>
                    </div>
                  ) : (
                    null
                  )
                }

                <div className="upper-div-view-prof">
                  <div className="comm_form_border_box cst_post_outer_box padd-custm-main mt-4">
                    <div className="profesion-summery marg-b-main-post">
                      <h3>posts</h3>
                    </div>
                    {userPost && userPost?.length > 0 ?
                      (
                        userPost
                          .sort((a, b) => {
                            const aDate = parseRelativeTime(a.created_at);
                            const bDate = parseRelativeTime(b.created_at);
                            return bDate - aDate;
                          })
                          .slice(0, visiblePosts)
                          .map((userposts, ind) => {
                            return (
                              <div className="mb-5 cst_inner_post_box">
                                <div className="upper-figure-date-main d-flex justify-content-between">
                                  <div className="inner-profile-box d-flex" key={ind}>
                                    {(userposts?.user || userposts?.employer) ? (
                                      <figure className='prof-etxt-area'>
                                        <img src={userposts?.user?.image || userposts?.employer?.image || pofilelogo} alt="" />
                                      </figure>
                                    )
                                      :
                                      (
                                        <figure className='prof-etxt-area'>
                                          <img src={pofilelogo} alt="" />
                                        </figure>
                                      )
                                    }

                                    <div className="name-box">
                                      <h3>{userposts?.user?.name || userposts?.employer?.company_name}</h3>
                                      <h6>{userposts?.user?.location || userposts?.employer?.headquarter_location}</h6>
                                    </div>


                                  </div>
                                  <div>
                                    <p className='minut-post'>{userposts?.created_at}</p>

                                  </div>
                                </div>
                                <div
                                  className="content-post"
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => navigate(`/post-detail`, { state: { post: userposts } })}
                                >
                                  <p>
                                    {/* {parse(userposts?.content)} */}
                                    {showMoreStates[ind] ? parse(userposts?.content) : parse(userposts?.content.substring(0, 700))}
                                    {
                                      parse(userposts?.content).length < 700 &&
                                      <button onClick={(e) => {
                                        e.stopPropagation();
                                        toggleShowMore(ind);
                                      }}
                                        style={{ background: "none", border: "none", fontWeight: 400, fontFamily: "sans-serif", color: "rgba(69, 67, 68, 0.8)" }}>
                                        {parse(userposts?.content).length < 700 && (showMoreStates[ind] ? 'show less' : '...see more')}
                                      </button>

                                    }
                                  </p>
                                </div>
                                {/* <div className="hastag d-flex">
                            <h6>#Plumbering</h6>
                            <h6>#Plumbering</h6>
                            <h6>#Working</h6>
                          </div> */}
                                <div className="img-post">


                                  {userposts.media && userposts?.media?.length > 0 && (
                                    <div className="">
                                      <Swiper
                                        pagination={{
                                          clickable: true,
                                        }}
                                        modules={[Pagination]}
                                        spaceBetween={10}
                                        slidesPerView={1}
                                        onSlideChange={() => console.log('slide change')}
                                        onSwiper={(swiper) => console.log(swiper)}
                                      >
                                        {/* <div className="media-gallery"> */}

                                        {userposts?.media?.map((mediaItem, index) => (
                                          <SwiperSlide>
                                            <div className="inner-body-all" onClick={() => navigate(`/post-detail?post_id=${userposts?.id}`, { state: { post: userposts } })} style={{ cursor: 'pointer' }}>
                                              <figure key={index}>
                                                {mediaItem?.type === 1 ?
                                                  (
                                                    <img src={`${mediaItem.path}`}
                                                      alt={`Media ${index + 1}`}
                                                      style={{ width: '100%' }}

                                                    />
                                                  )
                                                  : (
                                                    <div className="recatPlayerWrapper">
                                                      <ReactPlayer
                                                        controls
                                                        url={`${mediaItem.path}`}
                                                        type={`video/${mediaItem.path.split('.').pop()}`}
                                                        playing={playingIndex === userposts?.id}
                                                        onPlay={() => handlePlay(userposts?.id)}
                                                        onPause={() => handlePause(userposts?.id)}
                                                        width={30}
                                                        height={70}
                                                        margin='auto'
                                                      />
                                                    </div>
                                                  )
                                                }
                                              </figure>
                                            </div>
                                          </SwiperSlide>
                                        ))}

                                      </Swiper>
                                    </div>
                                  )
                                  }
                                </div>

                                <div className="like-comment-share">
                                  <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                      <img
                                        src={userposts?.is_liked == true ? likeamin : unlikeamin}
                                        alt="like-icon"
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => handleLike(userposts)}
                                      />
                                      <p><span>{userposts?.likes_count}</span> Likes</p>
                                    </div>
                                    <div
                                      className="like-main d-flex"
                                      style={{ cursor: 'pointer' }}
                                      onClick={() => navigate(`/post-detail`, { state: { post: userposts } })}
                                    >
                                      <img src={comment} alt="" />
                                      <p><span>{userposts?.comments_count}</span> Comments</p>
                                    </div>
                                  </div>
                                  <div className="like-main d-flex"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => {
                                      setShareLink(userposts?.post_link);
                                      setShow2(true);
                                    }}>
                                    <img src={share_img} alt="" />
                                    <p>Share</p>
                                  </div>
                                  <Modal show={show2} onHide={handleClose2} centered className='custm-modal like-modal'>
                                    <Modal.Header className='border-0' closeButton />
                                    <Modal.Body>
                                      <div className="inner-modal-up p-4">
                                        <div className="mt-2">
                                          <div className="">
                                            <div className="inner-radio-btns tag-connec w-100 border-0">
                                              <Form>
                                                <div className="audience-radio check-b-amin">

                                                  <div className="search-all-main-drop">
                                                    <CiSearch />
                                                    <Form.Control
                                                      type="text"
                                                      placeholder="Search..."
                                                      className="search-any-thing"
                                                      value={searchConnections3}
                                                      onChange={handleSearchChange3}
                                                    />
                                                  </div>

                                                  <h5>List Of Connections</h5>



                                                  {myConnection && myConnection?.length > 0 ?
                                                    (
                                                      myConnection.map((conn, id) => {
                                                        const userIdShare = conn?.employerDetails?.user_id || conn?.jobSeekerDetails?.user_id;
                                                        const isCheckedShare = share.includes(userIdShare);

                                                        return (
                                                          <Form.Group className="custom-checkbox2" key={id}>
                                                            <Form.Check
                                                              type="checkbox"
                                                              label={conn?.employerDetails?.company_name || conn?.jobSeekerDetails?.name}
                                                              ids={conn?.employerDetails?.user_id || conn?.jobSeekerDetails?.user_id}
                                                              checked={isCheckedShare}
                                                              onChange={(e) => handleCheckboxShare(userIdShare, e.target.checked)}
                                                            />
                                                          </Form.Group>
                                                        )
                                                      })
                                                    )
                                                    :
                                                    (
                                                      <h5 className="chat-amin-all mt-3">No connection</h5>
                                                    )
                                                  }


                                                </div>

                                                <div className="mt-4">
                                                  <Form.Control
                                                    type="text"
                                                    value={shareLink}
                                                    readOnly
                                                    className="prefilled-url"
                                                  />
                                                </div>
                                                <div className="d-flex share_cst_post">
                                                  <div className=' mt-4 d-flex align-items-center justify-content-center'>
                                                    <Button
                                                      className="main_btn mt-2"
                                                      onClick={handleCopyUrl}
                                                    >
                                                      Copy Url</Button>
                                                  </div>
                                                  <div className=' mt-4 d-flex align-items-center justify-content-center'>
                                                    <Button
                                                      className="main_btn mt-2"
                                                      onClick={() => {
                                                        if (share.length > 0) {
                                                          sharePost()
                                                        }
                                                        else {
                                                          toast.warning("Please check atleast one connection.")
                                                        }
                                                      }}
                                                    >
                                                      Share Url</Button>
                                                  </div>
                                                </div>
                                              </Form>
                                            </div>
                                          </div>


                                        </div>
                                      </div>
                                    </Modal.Body>
                                  </Modal>
                                </div>
                              </div>
                            )
                          })
                      )
                      :
                      (
                        <p className="chat-amin-all">No Post Posted</p>
                      )
                    }



                  </div>
                  <div className="text-center">
                    {visiblePosts < userPost.length && (
                      <button type="submit"
                        class="main_btn m-auto profile_setup_bottom_btn mt-3 btn btn-primary"
                        onClick={handleSeeMore}
                      >
                        See More
                      </button>
                    )}
                  </div>
                </div>

                {(connection?.type === "employer" || type === "employer") ? (
                  // <div className="comm_form_border_box padd-custm-main mt-4">
                  //   <div className="profesion-summery">

                  //     <h3>Company Culture</h3>
                  //     <p>{connectionDetail?.company_culture}</p>
                  //   </div>
                  // </div>
                  null
                ) : (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                      <h3>Previous Work Completed</h3>
                      {connectionDetail?.work_experience && connectionDetail?.work_experience.length > 0 ? (
                        connectionDetail.work_experience.map((work, index) => (
                          <div className="my-profile-exp padd-constrc pt-4 d-flex" key={index}>
                            <>
                              <TbBriefcaseFilled />
                              <div className="right-name">
                                <h4>{work.company_name}</h4>
                                <div className="degi-nmae d-flex">
                                  <p>{getJobTypeNameById(work.designation)}</p>
                                  <p>{work?.job_location}</p>
                                </div>
                                <div className="pres-year"><h6>{moment(work.start_date).format('MMM YYYY')}-{moment(work.end_date).format('MMM YYYY')}<span>{moment(work.end_date).diff(moment(work.start_date), 'years')} years</span></h6>

                                </div>
                                <p className='p-0 m-0'>{work.description}.</p>
                              </div>
                            </>
                          </div>
                        ))
                      ) : (
                        <p>No work experience available.</p>
                      )}
                    </div>
                  </div>
                )
                }



                {(connection?.type === "employer" || type === "employer") ? (
                  null
                ) : (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                      <h3>Education</h3>
                      {connectionDetail?.education?.length > 0 ? (
                        connectionDetail.education.map((education, index) => (
                          <div className="my-profile-exp pt-4 d-flex" key={index}>
                            <FaGraduationCap />
                            <div className="right-name">
                              <h4>{education.school_name}</h4>

                              <div className="pres-year">
                                <h6>{education.degree}</h6>
                              </div>
                              <div className="pres-year">
                                <h6>{moment(education.start_date).format('MMM YYYY')}-{moment(education.end_date).format('MMM YYYY')}</h6>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : null}
                    </div>

                  </div>

                )}


                {(connection?.type === "employer" || type === "employer") ? (
                  null
                ) : (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                      <h3>recommedation</h3>
                      <div className="upper-recmnd d-flex">
                        {connectionDetail?.recommendation?.length > 0 ? (
                          connectionDetail?.recommendation.map((recommendation, index) => (
                            <div className="my-profile-exp pt-4 d-flex align-items-start" key={index}>
                              <img src={ribbon} alt="" />
                              <div className="right-name">
                                <h4>{recommendation.organisation_name}</h4>
                                <div className="pres-year">
                                  <h6>{recommendation.issue_month} {recommendation.issue_date}</h6>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}

                {(connection?.type === "employer" || type === "employer") ? (
                  null
                ) : (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                      <h3>skills</h3>
                      <div className="my-profile-exp pt-4">
                        <div className="tags-skil d-flex">
                          {connectionDetail?.skills?.length > 0 ? (
                            connectionDetail?.skills.map((skill, key) => (
                              <div className="first-tag" key={key}>
                                <p>{skill.label}</p>
                              </div>
                            ))
                          ) : null}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {connection?.type === "employer" || type === "employer" ? (
                  null
                ) : (
                  <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                      <h3>Projects</h3>
                      {connectionDetail?.achievements?.length > 0 ? (
                        connectionDetail?.achievements.map((achievements, key) => (
                          <div className="my-profile-exp border-bott pt-4 d-flex" key={key}>
                            <HiMiniTrophy />
                            <div className="right-name">
                              <h4>{achievements.achievement}</h4>
                              <p>{achievements.description}</p>
                            </div>
                          </div>
                        ))
                      ) : null}
                    </div>
                  </div>
                )}

              </div>
            )
            :
            <p className="chat-amin-all">No Detail Found</p>
        }
      </div >

    </>
  )
}

export default ConnectionDetails