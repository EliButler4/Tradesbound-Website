import React, { useState, useEffect } from 'react'
import Header_JS from '../../components/Job_Seeker/Header_JS'
import Button from "react-bootstrap/Button";
import { TbBriefcaseFilled } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa6";
import ribbon from '../../Assets/Images/recommendation 2.svg'
import rpo from '../../Assets/Images/hg.png'
import { HiMiniTrophy } from "react-icons/hi2";
import Form from 'react-bootstrap/Form';
import Loader from '../Loader';
import { PiPencilSimpleLine } from "react-icons/pi";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import moment from 'moment/moment';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { BASE_URL, DELETE_POST, GET_JOBSEEKER_POSTS, GET_POST_LIKE, GET_USER_CONNECTIONS, POST_SHARE, UPDATE_USER_IMAGE } from '../../API';
import { fetchUserDetails } from '../../store/actions/Data';
import { useNavigate } from 'react-router-dom';
import Footer from '../Footer'
import { Quill } from 'react-quill';
import pofilelogo from "../../Assets/Images/profile-logo.png";
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import parse from 'html-react-parser';
import ReactPlayer from "react-player";
import { RxCross2 } from "react-icons/rx";
import likeamin from "../../Assets/Images/Frame (8).svg";
import unlikeamin from '../../Assets/Images/Frame.png';
import comment from "../../Assets/Images/Frame (9).svg";
import shareImg from "../../Assets/Images/Vector (5).png";
import { Modal } from 'react-bootstrap';
import { CiSearch } from "react-icons/ci";

const Align = Quill.import("attributors/style/align");
Align.whitelist = ["left", "center", "right", "justify"];
Quill.register(Align, true);


function Profile_JS() {
  const loginData = useSelector((state) => state.data.loginData);

  let token = localStorage.getItem('token')
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, control, setValue, setError, trigger, clearErrors } = useForm();
  const { userDetails, loading, error } = useSelector((state) => state.data);
  const [jobSeekerPosts, setJobSeekerPosts] = useState([]);
  const [visiblePosts, setVisiblePosts] = useState(3);
  const [showMoreStates, setShowMoreStates] = useState(Array(jobSeekerPosts.length).fill(false));
  const [isLiked, setIsLiked] = useState({});
  const [shareLink, setShareLink] = useState(null)
  const [show2, setShow2] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('public');
  const [searchConnections3, setSearchConnections3] = useState("");
  const [myConnection, setMyConnection] = useState({})
  const [share, setShare] = useState([]);
  const [copiedContent, setCopiedContent] = useState("");
  const [show3, setShow3] = useState(false);
  const [allConnectionsLength, setAllConnectionsLength] = useState(0);
  const [currentPostId, setCurrentPostId] = useState(null);

  const current = [
    ...userDetails?.work_experience.filter(job => job.isCurrently === true),
    ...userDetails?.work_experience.filter(job => job.isCurrently === false)
      .sort((a, b) => moment(b.end_date).isBefore(moment(a.end_date)) ? -1 : 1)
  ];

  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData);

  useEffect(() => {
    window.scrollTo(0, 0)
    getJobSeekerPosts();
    dispatch(fetchUserDetails());
  }, []);
  const handleClose3 = () => {
    setShow3(false);
  };

  useEffect(() => {
    allConnectionsHandler()
  }, [searchConnections3])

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
  if (error) {
    toast.error(error);
    // return <div>Error: {error}</div>;
  }

  const getJobSeekerPosts = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.get(BASE_URL + GET_JOBSEEKER_POSTS, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        setJobSeekerPosts(response?.data?.data?.posts)
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const loadFile = async (event) => {
    const allowedTypes = ['image/png', 'image/jpg', 'image/jpeg'];
    const disallowedExtensions = ['jfif'];

    if (!event.target.files || event.target.files.length === 0) {
      toast.error("Please select a file.");
      return;
    }

    const file = event.target.files[0];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (!allowedTypes.includes(file.type) || disallowedExtensions.includes(fileExtension)) {
      toast.error("Only JPG and PNG files are allowed.");
      setValue('logo', '');

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size should not exceed 5MB.');
      setValue('logo',)

      return;
    }

    //   if (file.width <= 127 && file.height <= 127) {
    //       toast.error('Image dimensions should below 127x127 px.');
    //       setValue('logo',)
    //       return;
    //   }

    clearErrors('logo');
    const formData = new FormData();
    formData.append('image', file)
    formData.append('type', 'users')
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      }

      const response = await axios.post(
        BASE_URL + UPDATE_USER_IMAGE, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message)
        dispatch(fetchUserDetails());
      }
      else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error)
      }
    } catch (error) {
      const errorMessage = error.response?.data.error_description || "An error occurred";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }


  const allConnectionsHandler = async (id = null) => {
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let url = BASE_URL + GET_USER_CONNECTIONS + `?search_text=${searchConnections3}`;
      if (id) { url = `${url}?designation_id=${id}` }

      // const response = await axios.get(BASE_URL + GET_USER_CONNECTIONS, { headers });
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

  const handleClose2 = () => {
    setSelectedLabel('category')
    setShow2(false);
  };

  const [playingIndex, setPlayingIndex] = useState(null);

  const handlePlay = (index) => {
    setPlayingIndex(index);
  };

  const handlePause = (index) => {
    if (playingIndex === index) {
      setPlayingIndex(null);
    }
  };

  const handleSearchChange3 = (e) => {
    setSearchConnections3(e.target.value);
  }

  const handleLike = (postss) => {
    const newLikedPosts = postss?.is_liked;
    setIsLiked(newLikedPosts);
    getPostLikes(postss?.id);
  };

  const handleCheckboxShare = (userIdShare, isCheckedShare) => {
    if (isCheckedShare) {
      setShare((prev) => [...prev, userIdShare]);
    } else {
      setShare((prev) => prev.filter((id) => id !== userIdShare));
    }
  };

  const handleSeeMore = () => {
    setVisiblePosts(prevState => prevState + 3)
  }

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


    setIsLoading(true);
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
        // toast.success(response.data.message);
        toast.success("Link Shared Successfully");
        getJobSeekerPosts();
        setShare([]);
        setCopiedContent('')
        setShow2(false);
      }
    } catch (error) {
      setIsLoading(false);
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  const getPostLikes = async (postId) => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };


    try {
      let url = `${BASE_URL}${GET_POST_LIKE}?post_id=${postId}`;
      // if (id) { url = `${url}?post_id=${id}` }

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        getJobSeekerPosts();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description;
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);
    return jobType ? jobType.job_type : 'Job Type Not Found';
  }


  const deletePostHandler = async (post_id) => {
    const formData = new FormData();
    formData.append("post_id", post_id);

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const response = await axios.post(
        BASE_URL + DELETE_POST, formData, { headers }
      );

      if (response.data.code === 200 && response.data.status === true) {
        setIsLoading(false);
        toast.success(response.data.message);
        getJobSeekerPosts()
        handleClose3();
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
      <Loader isLoading={loading || isLoading} />
      <Header_JS />
      <div className="container mt-5">
        <div className="comm_form_border_box padd-custm-main">
          <div className="inner-my-profile d-flex justify-content-between">
            <div className="my-profile-left d-flex">
              <div className="profile-pic">
                <label className="-label" for="file">
                  <span className="glyphicon glyphicon-camera">
                    <PiPencilSimpleLine />
                  </span>
                </label>
                <Form.Control
                  id="file"
                  type="file"
                  name="profile_picture"
                  onChange={loadFile}
                  accept=".jpg, .jpeg, .png"
                />
                <figure className="profile-img-edit">
                  <img src={userDetails?.image ? userDetails.image : rpo} alt="" />
                </figure>
              </div>
              <div className="name-deginaton">
                <h3>{userDetails?.name}</h3>

                <p>{getJobTypeNameById(current[0]?.designation)}</p>
                <Button
                  className="main_btn profile_setup_bottom_btn mt-0"
                  onClick={() => navigate('/jobseeker/edit-profile')}
                >
                  Edit Profile
                </Button>

              </div>



            </div>
            <div className="occupation-al">
              <div className="first-occup d-flex">

                <h6>Job Title</h6>
                <p>{getJobTypeNameById(current[0]?.designation)}</p>

              </div>
              <div className="first-occup d-flex">

                <h6>Address</h6>
                <p>{userDetails?.location}</p>

              </div>
              <div className="first-occup d-flex">

                <h6>Contact Number</h6>
                <p>{userDetails?.phone_number}</p>

              </div>
              <div className="first-occup d-flex">

                <h6>Email Address</h6>
                <p>{userDetails?.email}</p>

              </div>

            </div>

          </div>

        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>Professional Summary</h3>
            <p>{userDetails?.professional_summary}</p>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>Previous Work Completed</h3>
            <div className="my-profile-exp padd-constrc pt-4 d-flex">
              {userDetails?.work_experience && userDetails?.work_experience.map((work, key) =>
                <>
                  <TbBriefcaseFilled />
                  < div className="right-name" key={key}>
                    <h4>{work.company_name}</h4>
                    <div className="degi-nmae d-flex">
                      <p>{getJobTypeNameById(work.designation)} </p>
                      {/* <p>Full Time</p> */}
                    </div>
                    <div className="pres-year"><h6>{moment(work.start_date).format('MMM YYYY')}-{work?.isCurrently ? 'Present' : moment(work.end_date).format('MMM YYYY')}
                      <span>
                        {work?.isCurrently
                          ? moment(new Date()).diff(moment(work.start_date), 'years')
                          : moment(work.end_date).diff(moment(work.start_date), 'years')} years

                      </span>
                    </h6>

                    </div>
                    <p className='p-0 m-0'>{work.description}.</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>Education</h3>
            {userDetails?.education && userDetails.education.map((education, key) =>
              <div className="my-profile-exp pt-4 d-flex" key={key}>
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
            )}
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>recommedation</h3>
            <div className="upper-recmnd d-flex">
              {userDetails?.recommendation && userDetails.recommendation.map((recommendation, key) =>
                <div className="my-profile-exp pt-4 d-flex align-items-start" key={key}>
                  <img src={ribbon} alt="" />
                  <div className="right-name">
                    <h4>{recommendation.organisation_name}</h4>
                    <div className="pres-year">
                      <h6>{recommendation.issue_month} {recommendation.issue_date}</h6>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>skills</h3>
            <div className="my-profile-exp pt-4">
              <div className="tags-skil d-flex">
                {userDetails?.skills && userDetails.skills.map((skill, key) =>
                  <div className="first-tag" key={key}>
                    <p>{skill.label}</p>
                  </div>)}
              </div>
            </div>

          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>Projects</h3>
            {userDetails?.achievements && userDetails.achievements.map((achievements, key) =>
              <div className="my-profile-exp border-bott pt-4 d-flex" key={key}>
                <HiMiniTrophy />
                <div className="right-name">
                  <h4>{achievements.achievement}</h4>
                  <p>{achievements.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div class="tab-content" id="nav-tabContent">
          <div
            class="tab-pane fade show active"
            id="nav-home"
            role="tabpanel"
            aria-labelledby="nav-home-tab"
            tabindex="0"
          >
            <div className="employer_post_wrapper">
              {
                (jobSeekerPosts && jobSeekerPosts.length > 0) ?
                  jobSeekerPosts
                    .sort((a, b) => {
                      const aDate = parseRelativeTime(a.created_at);
                      const bDate = parseRelativeTime(b.created_at);
                      return bDate - aDate;
                    })
                    .slice(0, visiblePosts)
                    ?.map((post, index) => {
                      return (
                        <div className="comm_form_border_box padd-custm-main" key={index}>
                          <div className="upper-figure-date-main d-flex justify-content-between">

                            <div className="inner-profile-box d-flex">
                              <figure className="prof-etxt-area">
                                <img src={post?.user?.image || pofilelogo} alt="" />
                              </figure>
                              <div className="name-box">
                                <h3>{post?.user?.name}</h3>
                                <h6>{post?.user?.location}</h6>
                              </div>
                            </div>
                            <p className='minut-post'>{post?.created_at}</p>
                          </div>
                          <div className="content-post" onClick={() => navigate(`/post-detail?post_id=${post?.id}`, { state: { post: post } })} style={{ cursor: 'pointer' }}>
                            <p style={{ cursor: 'pointer' }}>

                              {showMoreStates[index] ? parse(post?.content) : parse(post?.content.substring(0, 700))}
                              <button onClick={(e) => {
                                e.stopPropagation();
                                toggleShowMore(index);
                              }}
                                style={{ background: "none", border: "none", fontWeight: 400, fontFamily: "sans-serif", color: "rgba(69, 67, 68, 0.8)" }}>
                                {parse(post?.content).length < 700 && (showMoreStates[index] ? 'show less' : '...see more')}
                              </button>
                            </p>
                          </div>
                          <div className="d-flex flex-wrap gap-3">
                            {
                              post?.tagged_users_details != null &&
                              post?.tagged_users_details?.map((tag, index) => {
                                return (
                                  <div className="hastag d-flex" style={{ cursor: 'pointer' }} key={index}
                                    onClick={() => navigate(`${loginData?.type == 1 ? (loginData?.id == tag?.jobSeekerDetails?.user_id ? '/jobseeker/profile' : '/view-profile') : (loginData?.id == tag?.employerDetails?.user_id ? '/employer/profile' : '/view-profileemp')}`, { state: { profile: tag } })}
                                  >
                                    <h6>#{tag?.employerDetails?.company_name || tag?.jobSeekerDetails?.name}</h6>
                                  </div>

                                )
                              })
                            }
                          </div>
                          <div className="img-post">
                            {(post.media && post?.media?.length > 0) && (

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

                                  {post?.media?.map((mediaItem, index) => (
                                    <SwiperSlide>
                                      <div className="inner-body-all" onClick={() => navigate(`/post-detail?post_id=${post?.id}`, { state: { post: post } })} style={{ cursor: 'pointer' }} >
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
                                                  playing={playingIndex === post?.id}
                                                  onPlay={() => handlePlay(post?.id)}
                                                  onPause={() => handlePause(post?.id)}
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
                                  src={post?.is_liked === true ? likeamin : unlikeamin}
                                  alt="like-icon"
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => handleLike(post)}
                                />
                                <p
                                // onClick={handleShow}
                                // style={{ cursor: 'pointer' }}
                                >
                                  <span>{post?.likes_count > 0 && post?.likes_count} </span>
                                  {post?.likes_count > 1 ? 'Likes' : 'Like'}
                                </p>
                              </div>

                              <div
                                className="like-main d-flex"
                                style={{ cursor: 'pointer' }}
                                onClick={() => navigate(`/post-detail`, { state: { post: post } })}
                              >
                                <img src={comment} alt="" />
                                <p>
                                  <span>{post?.comments_count > 0 && post?.comments_count} </span>
                                  {post?.comments_count > 1 ? 'Comments' : 'Comment'}
                                </p>
                              </div>
                            </div>
                            <div className="d-flex flex-wrap gap-4">
                              <div
                                className="like-main d-flex"
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  setShareLink(post?.post_link);
                                  setShow2(true);
                                }}
                              >
                                <img src={shareImg} alt="" />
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

                              <div
                                className="like-main delete-main d-flex"
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  setShow3(true);
                                  setCurrentPostId(post?.id)
                                }} >
                                <i class="fa-solid fa-trash"></i>
                                <p>Delete</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  :
                  <span className="chat-amin-all">No Post Available</span>

              }

              <div className="text-center">
                {visiblePosts < jobSeekerPosts.length && (
                  <button type="submit"
                    class="main_btn m-auto profile_setup_bottom_btn mt-3 btn btn-primary"
                    onClick={handleSeeMore}
                  >
                    View More Posts
                  </button>
                )}

              </div>
            </div>
          </div>
        </div>
      </div >
      <Footer />
      <Modal show={show3} onHide={handleClose3} centered className='comm_modal delete_modal'>
        <Modal.Body>
          <div className="inner_content">

            <div className="modal_top_icon">
              <RxCross2 color="red" style={{ cursor: 'pointer' }} />
            </div>

            <h5 className="heading">Delete Post!</h5>
            <p className="discrp">Do you really want to delete post?</p>


            <div className="d-flex modal_two_btn">
              <div className='d-flex align-items-center justify-content-center'>
                <Button
                  className="main_btn"
                  onClick={() => setShow3(false)}
                >
                  No</Button>
              </div>
              <div className='d-flex align-items-center justify-content-center '>
                <Button
                  className="main_btn seconday_btn btn-primary"
                  onClick={() => deletePostHandler(currentPostId)}
                >
                  Yes</Button>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default Profile_JS