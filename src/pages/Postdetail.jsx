import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import Header_JS from '../components/Job_Seeker/Header_JS'
import Header_Emp from '../components/Employer/Header_Emp'
import pofilelogo from '../Assets/Images/profile-logo.png'
import likeamin from '../Assets/Images/Frame (8).svg'
import sharesImg from '../Assets/Images/Vector (5).png'
import comment from '../Assets/Images/Frame (9).svg'
import postimg from '../Assets/Images/Placeholder image.png'
import unlikeamin from '../Assets/Images/Frame.png';
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import Modal from 'react-bootstrap/Modal';
import card_img from "../Assets/Images/image_cs.png";
import deleteimg from '../Assets/Images/dd.png'
import { AiFillLike } from "react-icons/ai";
import { BsFillSendFill } from "react-icons/bs";
import axios from 'axios';
import { ADD_COMMENTS, BASE_URL, DELETE_COMMENT, GET_COMMENT, GET_INDUSTRIES_LISTINGS, GET_JOB_TYPE_LISTINGS, GET_LIKE, GET_POST, GET_POST_LIKE, GET_SINGLE_POST_CONTENT, GET_USER_CONNECTIONS, POST_SHARE } from '../API';
import { toast } from "react-toastify";
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import moment from "moment/moment";
import { useSelector } from "react-redux";
import Loader from '../components/Loader';
import { CiSearch } from "react-icons/ci";
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import parse from 'html-react-parser';
import ReactPlayer from 'react-player';
import { RxCross2 } from 'react-icons/rx';

function Postdetail() {
  const location = useLocation();
  const { post } = location.state || {};
  const [isLiked, setIsLiked] = useState();
  const { userDetails, loginData } = useSelector((state) => state.data);
  const { employerDetails } = useSelector((state) => state.employerData);

  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  let token = localStorage.getItem('token')
  const [postDetail, setPostDetail] = useState('')
  const [comments, setComments] = useState([]);
  const [allLike, setAllLike] = useState([]);
  const [industryList, setIndustryList] = useState();
  const { jobTypeDetails } = useSelector((state) => state.jobTypeData);
  const [jobTypeIndustryList, setjobTypeIndusrtryList] = useState();
  const [postContent, setPostContent] = useState("");
  const [searchConnections3, setSearchConnections3] = useState("");
  const [shareLink, setShareLink] = useState(null)
  const [show2, setShow2] = useState(false);
  const [myConnection, setMyConnection] = useState({})
  const [share, setShare] = useState([]);
  const [copiedContent, setCopiedContent] = useState("");

  const queryString = window.location.hash.split('?')[1];
  const params = new URLSearchParams(queryString);
  const postId = params.get('post_id');

  const [playingIndex, setPlayingIndex] = useState(null);
  const [currentCommentId, setCurrentCommentId] = useState(null);
  const navigate = useNavigate();


  const [show3, setShow3] = useState(false);

  const handleClose3 = () => {
    setShow3(false);
  };


  const handlePlay = (index) => {
    console.log("index => ", index)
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


  useEffect(() => {
    getPostsDetail()
    getComments();
    getAllLikes();
    getIndustries();
  }, [])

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



      // const response = await axios.get(BASE_URL + GET_USER_CONNECTIONS, { headers });
      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        setMyConnection(response.data.data)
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

  const handleLike = (postDetail) => {
    const newLikedPosts = postDetail?.is_liked;
    setIsLiked(newLikedPosts);
    getPostLikes(postDetail?.id);
    getAllLikes();
  };

  const handleSearchChange3 = (e) => {
    setSearchConnections3(e.target.value);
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
        // toast.success(response.data.message);
        toast.success("Link Shared Successfully");
        getPostsDetail();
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
        getPostsDetail()
        getAllLikes();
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

  const getPostsDetail = async () => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = `${BASE_URL}${GET_SINGLE_POST_CONTENT}?post_id=${post?.id || postId}`;

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        const posts = response.data.data;
        setPostDetail(posts);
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

  const getComments = async () => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = `${BASE_URL}${GET_COMMENT}?post_id=${post?.id || postId}`;

      const response = await axios.get(url, { headers });
      const comments = response.data.data;

      if (response.data.code === 200 && response.data.status === true) {
        setComments(comments);
      } else if (response.data.code === 403 && response.data.status === false) {
        setComments(comments);
      }
      setPostContent("");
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

  const getAllLikes = async () => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = `${BASE_URL}${GET_LIKE}?post_id=${post?.id || postId}`;
      // if (id) { url = `${url}?designation_id=${id}` }

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        // const comments = response.data.data;
        setAllLike(response.data.data);
        // setPostContent("");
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

  const postComment = async () => {
    if (postContent.trim() == '') {
      return;
    }
    if (postContent.length >= 300) {
      toast.error("Comment must be less then 300 characters.");
      return
    }
    const formData = new FormData();

    formData.append('post_id', post?.id || postId)
    formData.append('comment', postContent)


    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + ADD_COMMENTS, formData, { headers });


      if (response.data.code === 200 && response.data.status === true) {

        getPostsDetail();
        getComments();
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
        getComments();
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

  const deleteCommentHandler = async (currentCommentId) => {

    const formData = new FormData();

    formData.append('comment_id', currentCommentId)
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + DELETE_COMMENT, formData, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        getPostsDetail();
        getComments();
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
      handleClose3();
    }
  }

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
    getAllLikes();
  }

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
      <Loader isLoading={isLoading} />

      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="comm_form_border_box padd-custm-main mt-4">
            <div className="inner-profile-box d-flex"
              onClick={() => navigate(`${loginData?.type == 1 ? (loginData?.id == postDetail?.user_id ? '/jobseeker/profile' : '/view-profile') : (loginData?.id == postDetail?.user_id ? '/employer/profile' : '/view-profileemp')}`, { state: { user_id: postDetail?.user_id, type: postDetail?.employer !== null ? 'employer' : 'job_seeker' } })}
              style={{ cursor: 'pointer' }}
            >
              <figure className='prof-etxt-area'>
                {(postDetail?.user || postDetail?.employer) && (
                  <img src={postDetail?.user?.image || postDetail?.employer?.image}
                    alt={``}

                  />
                )
                }              </figure>
              <div className="name-box">
                <h3>{postDetail?.user?.name || postDetail?.employer?.company_name}</h3>
                <h6>{postDetail?.user?.location || postDetail?.employer?.headquarter_location}</h6>
              </div>

            </div>
            <div className="content-post">
              <p>{parse(postDetail && postDetail?.content)}</p>
            </div>
            {/* <div className="hastag d-flex"> */}
            {/* <h6>#Plumbering</h6>
              <h6>#Plumbering</h6>
              <h6>#Working</h6> */}
            {/* </div> */}
            <div className="d-flex flex-wrap gap-3">
              {
                postDetail?.tagged_users_details != null &&
                postDetail?.tagged_users_details?.map((tag, index) => {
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

              {(postDetail.media && postDetail?.media?.length > 0) && (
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

                    {postDetail?.media?.map((mediaItem, index) => (
                      <SwiperSlide>
                        <div className="inner-body-all">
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
                                    playing={playingIndex === index}
                                    onPlay={() => handlePlay(index)}
                                    onPause={() => handlePause(index)}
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
                <div
                  className="like-main d-flex"
                >
                  <img
                    src={postDetail?.is_liked === true ? likeamin : unlikeamin}
                    alt="like-icon"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLike(postDetail)}
                  />
                  <p
                    onClick={handleShow}
                    style={{ cursor: 'pointer' }}
                  >
                    <span>{postDetail?.likes_count > 0 && postDetail?.likes_count} </span> {postDetail?.likes_count > 1 ? 'Likes' : 'Like'}</p>
                </div>
                <Modal show={show} onHide={handleClose} centered className='custm-modal like-modal'>
                  <Modal.Header className='border-0' closeButton>

                  </Modal.Header>
                  <Modal.Body>
                    <div className="inner-modal-up p-4">
                      <div className=" mt-2">

                        <h4 className="comm_sub_heading mb-0 d-flex align-items-center gap-3">All Likes <AiFillLike />
                        </h4>
                        <div className="comm_form_border_box  mt-4">
                          {allLike && allLike?.length > 0 ? (
                            allLike.map((like, id) => {

                              return (
                                <ul className="notifications_ul" key={id}>
                                  <li className="notifications_li">
                                    <div class="d-flex notify_inner_row like_pop_row">
                                      <div class="d-flex content">
                                        {
                                          like?.user || like?.employer ?
                                            (
                                              <figure className="notify_img">
                                                <img src={like?.user?.image || like?.employer?.image} alt="" />
                                              </figure>
                                            )
                                            :
                                            (
                                              <figure className="notify_img">
                                                <img src={card_img} alt="" />
                                              </figure>
                                            )
                                        }

                                        <div className="name-and-profile">
                                          <h5>{like?.user?.name || like?.employer?.company_name}</h5>
                                          <p className="discrp">
                                            {/* {getJobTypeName(like?.user?.work_experience)} */}
                                          </p>
                                        </div>
                                      </div>
                                      <div class="time_box">
                                        <p className="time">
                                          <AiFillLike />
                                        </p>

                                      </div>
                                    </div>
                                  </li>

                                </ul>
                              )
                            })
                          )
                            : (
                              <h5>No likes Found</h5>
                            )
                          }

                        </div>
                      </div>
                    </div>
                  </Modal.Body>

                </Modal>
                <div className="like-main d-flex">
                  <img src={comment} alt="" />
                  <p><span>{postDetail?.comments_count > 0 && postDetail?.comments_count}</span> {postDetail?.comments_count > 1 ? 'Comments' : 'Comment'}</p>
                </div>
              </div>
              <div className="like-main d-flex"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setShareLink(postDetail?.post_link);
                  setShow2(true);
                }}
              >
                <img src={sharesImg} alt="" />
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
            <div className="comments-main-all">

              <div className="inner-comments">
                {comments?.length > 0 && (
                  comments?.map((comm, ind) => {

                    return (
                      <div className="first-comment d-flex" key={ind}>
                        {comm?.user || comm?.employer ? (
                          <figure className='img-comment'
                            onClick={() => navigate(`${comm?.employer !== null ? (loginData?.id == comm?.user_id ? '/employer/profile' : '/view-profileemp') : (loginData?.id == comm?.user_id ? '/jobseeker/profile' : '/view-profile')}`, { state: { user_id: comm?.user_id, type: comm?.employer !== null ? 'employer' : 'job_seeker' } })}
                            style={{ cursor: 'pointer' }}
                          >
                            <img src={comm?.user?.image || comm?.employer?.image || card_img} alt="" />
                          </figure>
                        )
                          :
                          (
                            <figure className='img-comment'>
                              <img src={card_img} alt="" />
                            </figure>
                          )
                        }

                        <div className="comment-show">
                          <h5
                            onClick={() => navigate(`${comm?.employer !== null ? (loginData?.id == comm?.user_id ? '/employer/profile' : '/view-profileemp') : (loginData?.id == comm?.user_id ? '/jobseeker/profile' : '/view-profile')}`, { state: { user_id: comm?.user_id, type: comm?.employer !== null ? 'employer' : 'job_seeker' } })}
                            style={{ cursor: 'pointer' }}
                          >{comm?.user?.name || comm?.employer?.company_name}</h5>
                          <h6>
                            {/* {getJobTypeName(comm?.user?.work_experience)} */}
                          </h6>
                          <p>{comm?.comment}</p>
                          {
                            userDetails?.user_id === postDetail?.user?.user_id &&
                            <div
                              className="like-main delete-main delete_notification d-flex"
                              style={{ cursor: 'pointer' }}
                              onClick={() => {
                                setShow3(true);
                                setCurrentCommentId(comm?.id)
                              }} >
                              <i class="fa-solid fa-trash"></i>
                              <p>Delete</p>
                            </div>
                          }
                        </div>
                      </div>
                    )
                  })
                )
                }
              </div>
              <div className="upper-amin-comment-send">
                <div className="leave-comment-here d-flex gap-3">
                  {userDetails || employerDetails ? (
                    <figure className='img-comment'>
                      <img src={userDetails?.image || employerDetails?.image} alt="" />
                    </figure>
                  )
                    :
                    (
                      <figure className='img-comment'>
                        <img src={card_img} alt="" />
                      </figure>
                    )
                  }

                  <div className="input-comment w-100">
                    <Form.Control
                      id="id1"
                      autofocus
                      as="textarea"
                      placeholder="Leave a comment here"
                      style={{ height: '70px' }}
                      value={postContent}

                      onChange={(e) => setPostContent(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          postComment(postContent);
                        }
                      }}

                    />
                  </div>


                </div>
                <button className="comment" onClick={() => postComment(postContent)}>

                  Comment
                  <BsFillSendFill />

                </button>
              </div>


            </div>
          </div>


        </div>
      </div>

      <Modal show={show3} onHide={handleClose3} centered className='comm_modal delete_modal'>
        <Modal.Body>
          <div className="inner_content">

            <div className="modal_top_icon">
              <RxCross2 color="red" style={{ cursor: 'pointer' }} />
            </div>

            <h5 className="heading">Delete Comment</h5>
            <p className="discrp">Do you really want to delete this comment?</p>


            <div className="d-flex modal_two_btn">
              <div className='d-flex align-items-center justify-content-center'>
                <Button
                  className="main_btn"
                  onClick={() => {
                    setShow3(false);
                  }}
                >
                  No</Button>
              </div>
              <div className='d-flex align-items-center justify-content-center '>
                <Button
                  className="main_btn seconday_btn btn-primary"
                  onClick={() => deleteCommentHandler(currentCommentId)}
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

export default Postdetail