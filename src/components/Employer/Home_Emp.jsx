import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import Header from '../Header'
import Header_JS from '../Job_Seeker/Header_JS'
import Header_Emp from './Header_Emp'
import pofilelogo from '../../Assets/Images/profile-logo.png'
import likeamin from '../../Assets/Images/Frame (8).svg'
import shares from '../../Assets/Images/Vector (5).png'
import comment from '../../Assets/Images/Frame (9).svg'
import postimg from '../../Assets/Images/Placeholder image.png'
import unlikeamin from '../../Assets/Images/Frame.png';
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import { RiVideoFill, RiVipCrownFill } from "react-icons/ri";
import { FaTag } from "react-icons/fa6";
import { PiUsersFill } from "react-icons/pi";
import { ImProfile } from "react-icons/im";
import { IoChevronDownOutline } from "react-icons/io5";
import Footer from '../Footer';
import { useSelector } from 'react-redux';
import { BASE_URL, CREATE_POST, GET_GROUP, GET_INDUSTRIES_LISTINGS, GET_LIKE, GET_POST, GET_POST_LIKE, GET_USER_CONNECTIONS, POST_SHARE, UPLOAD_POST_FILE } from '../../API';
import { toast } from 'react-toastify';
import axios from 'axios';
import moment from 'moment/moment';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import Loader from '../Loader';
import { Modal } from 'react-bootstrap';
import { AiFillLike } from "react-icons/ai";
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import parse from 'html-react-parser';
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import { Quill } from 'react-quill';
import { MdWidgets } from "react-icons/md";
import ReactPlayer from 'react-player';

const Align = Quill.import("attributors/style/align");
Align.whitelist = ["left", "center", "right", "justify"];
Quill.register(Align, true);


function Home_Emp() {
  const loginData = useSelector((state) => state.data.loginData);
  const navigate = useNavigate()
  let token = localStorage.getItem('token')
  const [isLoading, setIsLoading] = useState(false);
  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData)
  const [industryList, setIndustryList] = useState();
  const [post, setPost] = useState([]);
  const [postContent, setPostContent] = useState("");
  const [isLiked, setIsLiked] = useState({});
  // const { userDetails, } = useSelector((state) => state.data);
  const [mediaPath, setMediaPath] = useState([]);
  const [allConnectionsLength, setAllConnectionsLength] = useState(0);
  const [groupLength, setGroupLength] = useState(0);
  const [group, setGroup] = useState([]);
  const [files, setFiles] = useState([]);
  const [fileNames, setFileNames] = useState([]);
  const [visiblePosts, setVisiblePosts] = useState(3);
  const [isClicked1, setIsClicked1] = useState(false);
  const [myConnection, setMyConnection] = useState({})
  const [tags, setTags] = useState([]);
  const [allLike, setAllLike] = useState([]);
  const [audience, setAudience] = useState([]);
  const [searchConnections, setSearchConnections] = useState("");
  const [searchConnections2, setSearchConnections2] = useState("");
  const [searchConnections3, setSearchConnections3] = useState("");
  const [share, setShare] = useState([]);
  const [copiedContent, setCopiedContent] = useState("");
  const [shareLink, setShareLink] = useState(null)
  const [isClicked2, setIsClicked2] = useState(false);
  const [selectedLabelCategory, setSelectedLabelCategory] = useState('category');

  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [showMoreStates, setShowMoreStates] = useState(Array(post.length).fill(false));
  const postRefs = useRef({});

  const [playingIndex, setPlayingIndex] = useState(null);

  const handlePlay = (index) => {
    setPlayingIndex(index);
  };

  const handlePause = (index) => {
    if (playingIndex === index) {
      setPlayingIndex(null);
    }
  };

  const handleSearchChange = (e) => {
    setSearchConnections(e.target.value);
  }

  const handleSearchChange2 = (e) => {
    setSearchConnections2(e.target.value);
  }
  const handleSearchChange3 = (e) => {
    setSearchConnections3(e.target.value);
  }

  const modules = {
    toolbar: [
      ["bold", "italic"],
      [{ 'align': [] }],
    ],
  }

  const handleImgSecClick2 = () => {
    setIsClicked2(!isClicked2);
  };

  const toggleShowMore = (index, ref) => {
    const updatedStates = [...showMoreStates];
    updatedStates[index] = !updatedStates[index];
    setShowMoreStates(updatedStates);

    // Scroll to the post element when collapsing
    if (!updatedStates[index] && ref?.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };




  const [isClicked, setIsClicked] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('public');

  const handleClose = () => {
    if (audience?.length === 0) {
      setSelectedLabel('public')
    }
    setShow(false);

    setSearchConnections('')
    // setSelectedLabel("c");
  };
  const handleClose2 = () => {
    setShow2(false);
    setSearchConnections3('')

  };

  const imgSecRef = useRef(null);
  const imgSecRef2 = useRef(null);

  const handleImgSecClick = () => {
    setIsClicked(!isClicked);
  };
  const handleRadioChange = (event) => {
    const value = event.target.value;
    setSearchConnections2('')
    setSelectedLabel(value);
    if (value === "public") {
      setAudience([])
    }
    if (value === "custom") {
      setShow(true);
    }
    setIsClicked(false);
  };

  const handleCheckboxAudience = (userIdAud, isCheckedAud) => {
    if (isCheckedAud) {
      setAudience((prev) => [...prev, userIdAud]);
    } else {
      setAudience((prev) => prev.filter((id) => id !== userIdAud));
    }
  };

  const handleRadioChange2 = (event) => {
    const value = event.target.value;
    setSelectedLabelCategory(value);
    setIsClicked2(false);
  };

  const handleClickOutside = (event) => {
    if (imgSecRef.current && !imgSecRef.current.contains(event.target)) {
      setIsClicked(false);
    }
  };

  const handleClickOutside2 = (event) => {
    if (imgSecRef2.current && !imgSecRef2.current.contains(event.target)) {
      setIsClicked2(false);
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

  const handleCheckboxChange = (userId, isChecked) => {
    if (isChecked) {
      setTags((prevTags) => [...prevTags, userId]);
    } else {
      setTags((prevTags) => prevTags.filter((id) => id !== userId));
    }
  };

  const handleCheckboxShare = (userIdShare, isCheckedShare) => {
    if (isCheckedShare) {
      setShare((prev) => [...prev, userIdShare]);
    } else {
      setShare((prev) => prev.filter((id) => id !== userIdShare));
    }
  };


  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('click', handleClickOutside2);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('click', handleClickOutside2);
    };
  }, []);



  const handleClick1 = (e) => {
    if (e.target.closest('.new-iamge-sec')) {
      setIsClicked1(!isClicked);
      setSearchConnections2('')

    } else {
      setIsClicked1(false);
    }
  };


  useEffect(() => {
    document.addEventListener('click', handleClick1);
    return () => {
      document.removeEventListener('click', handleClick1);
    };
  }, [isClicked]);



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

  const getIndustryNameById = (id) => {
    const jobType = industryList?.find((job) => job?.id == id);
    return jobType ? jobType?.name : 'Job Type Not Found';
  };
  const handleSeeMore = () => {
    setVisiblePosts(prevState => prevState + 3)
  }
  const handleLike = (postss) => {
    const newLikedPosts = postss?.is_liked;
    setIsLiked(newLikedPosts);
    getPostLikes(postss?.id);
  };



  const videoRef = useRef(null);

  let current = [];

  useEffect(() => {
    getPosts()
    getIndustries()
    // allConnectionsHandler()
    getGroups();
  }, [])


  useEffect(() => {
    allConnectionsHandler()
  }, [searchConnections, searchConnections2, searchConnections3])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);




  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);
    return jobType ? jobType.job_type : 'Job Type Not Found';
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
        setIndustryList(response?.data?.data);

      } else if (response.data.code === 403 && response.data.status === false) {
        setIndustryList(response?.data?.data);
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

  const allConnectionsHandler = async (id = null) => {
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let url = BASE_URL + GET_USER_CONNECTIONS + `?search_text=${searchConnections || searchConnections2 || searchConnections3}`;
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
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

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
      } else if (response.data.code === 403 && response.data.status === false) {
        // toast.error(response.data.error);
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

  const [isPostSubmit, setIsPostSubmit] = useState(false);

  const uploadPostFile = async (e) => {
    setImages([]);
    setVideos([]);
    setIsPostSubmit(true);

    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);

    const formData = new FormData();

    const allowedImageTypes = ['image/png', 'image/jpg', 'image/jpeg'];
    const allowedVideoTypes = ['video/mp4', 'video/avi', 'video/mov'];

    for (let file of selectedFiles) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size should not exceed 10MB.');
        setIsLoading(false);
        return;
      }
      else if (allowedImageTypes.includes(file.type)) {
        formData.append('images[]', file);
        formData.append('media_type', 1);
      } else if (allowedVideoTypes.includes(file.type)) {
        formData.append('videos[]', file);
        formData.append('media_type', 2);
      }
    };

    const previewImages = [];
    const previewVideos = [];


    selectedFiles.forEach(file => {
      if (file.type.startsWith('image/')) {
        previewImages.push(URL.createObjectURL(file));
      } else if (file.type.startsWith('video/')) {
        previewVideos.push(URL.createObjectURL(file));
      }
    });

    setImages(previewImages);
    setVideos(previewVideos);

    setFileNames(selectedFiles.map(file => file.name));

    try {

      formData.append('type', 'post');

      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      };

      const response = await axios.post(BASE_URL + UPLOAD_POST_FILE, formData, { headers });


      if (response.data.code === 200 && response.data.status === true) {
        setIsLoading(false);
        if (previewImages.length > 0) {
          toast.success("Photo Uploaded!");
        }
        else if (previewVideos.length > 0) {
          toast.success("Video Uploaded!");
        }

        setMediaPath(response.data.paths);
        // setShow1(true)
      }
    } catch (error) {
      setIsLoading(false);
      const errorMessage = error.response?.data.error_description;
      toast.error(errorMessage);
    }

    setIsPostSubmit(false);

  };

  const submitHandler = async (data) => {
    if (postContent.trim() === '') {
      toast.error("Please add some text in box");
      return;
    }

    const formData = new FormData();
    formData.append("content", postContent);
    formData.append("visibility", selectedLabel)
    // formData.append("tags", JSON.stringify(tags))
    formData.append("audience", JSON.stringify(audience))
    formData.append("category", selectedLabelCategory)


    mediaPath.forEach((path, index) => {
      const extension = path.split('.').pop().toLowerCase();
      let mediaType = 0;

      if (['png', 'jpg', 'jpeg'].includes(extension)) {
        mediaType = 1;  // Image
      } else if (['mp4', 'avi', 'mov'].includes(extension)) {
        mediaType = 2;  // Video
      }


      formData.append("paths", JSON.stringify(mediaPath));
      formData.append("media_type", mediaType);
    });

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      };

      const response = await axios.post(
        BASE_URL + CREATE_POST, formData, { headers }
      );

      if (response.data.code === 200 && response.data.status === true) {
        setIsLoading(false);
        toast.success(response.data.message);
        setTags([]);
        setAudience([]);
        getPosts();
        setImages([]);
        setVideos([]);
        setPostContent('');
        // Additional logic here if needed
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
  const getPosts = async (id = null) => {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    try {
      let url = BASE_URL + GET_POST;
      // if (id) { url = `${url}?designation_id=${id}` }

      const response = await axios.get(url, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        const posts = response.data.data;
        setPost(posts);
        // setPostContent("");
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
        getPosts(); // Optionally refetch posts after the like is updated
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
        getPosts();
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


  return (
    <>
      <Header_Emp />
      <Loader isLoading={isLoading} />

      <div className="container mt-5">
        <div className="row row-gap-3">
          <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box  padd-custm-main pt-3 p-0">
                <div className="profile-img">
                  <figure className='porfile-img-main'>
                    <img src={employerDetails?.image ? employerDetails?.image : pofilelogo} alt="" />
                  </figure>
                  <div className="padd-comn border-b">
                    <h4 style={{ cursor: 'pointer' }} onClick={() => navigate("/employer/profile")}>{employerDetails?.company_name}</h4>
                    <h6>{getIndustryNameById(employerDetails?.industry)}</h6>
                    <h6>{current[0]?.designation}</h6>
                    <p>{employerDetails?.headquarter_location}</p>
                  </div>
                  <div className="about-alex padd-comn border-b">
                    <h6>About {employerDetails?.company_name}</h6>
                    <p>{employerDetails?.company_mission}</p>
                  </div>
                  <Link to={'/employer/premium-plan'} className="create-resume d-flex padd-comn">
                    <RiVipCrownFill />
                    <h6>Try Premium Plan</h6>
                  </Link>
                </div>
              </div>

            </div>

          </div>
          <div className="col-md-9">
            <div className="comm_form_border_box padd-custm-main">
              <div className="upper-profle-text-area d-flex ">
                <figure className='prof-etxt-area'>
                  <img src={employerDetails?.image ? employerDetails?.image : pofilelogo} alt="" />
                </figure>
                <Form.Group className="form-main-big borde-main-rr" controlId="exampleForm.ControlTextarea1">

                  <ReactQuill
                    as="textarea"
                    placeholder="Add a post and writing to engage your connections"
                    style={{ height: "150px", resize: "none" }}
                    value={postContent}
                    onChange={setPostContent}
                    theme="snow"
                    modules={modules}
                    preserveWhitespace={true}
                  />
                </Form.Group>
              </div>
              <div className="upper-btn-main-scg d-flex align-items-center">
                <div className="last-photo-video d-flex"
                  style={{ cursor: 'pointer' }}
                >
                  <div className="img-sec photo-i" style={{ position: 'relative' }} onClick={() => document.getElementById('photo-upload').click()}>
                    <FaRegImage
                    />
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={uploadPostFile}
                      style={{ display: 'none' }}

                      // style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0 }}
                      id="photo-upload"
                    />
                    <p>photo</p>

                  </div>
                  <div className="img-sec video-i" onClick={() => document.getElementById('video-upload').click()}>
                    <RiVideoFill
                    />
                    <input
                      type="file"
                      multiple
                      accept="video/*"
                      onChange={uploadPostFile}
                      style={{ display: 'none' }}
                      id="video-upload"
                    />
                    <p>Video</p>

                  </div>
                  <div
                    ref={imgSecRef}
                    className={`img-sec audience-i ${isClicked ? 'clicked' : ''}`}
                    onClick={handleImgSecClick}
                  >
                    <PiUsersFill />
                    <p>{selectedLabel || 'audience'}</p>
                    <div className="dropdown-main-radio">
                      <div className="inner-radio-btns">
                        <Form>
                          <div className="audience-radio">
                            <Form.Check
                              type="radio"
                              label="Public"
                              id="radio-check"
                              name="group1"
                              value="public"
                              defaultChecked='true'
                              checked={selectedLabel === "public"}
                              onChange={handleRadioChange}
                            />
                            <Form.Check
                              name="group1"
                              type="radio"
                              label="My Connections"
                              id="radio-check1"
                              value='connection'
                              checked={selectedLabel === "connection"}

                              onChange={handleRadioChange}
                            />
                            <Form.Check
                              name="group1"
                              type="radio"
                              label="Custom audience"
                              value="custom"
                              id="radio-check2"
                              checked={selectedLabel === "custom"}

                              onChange={handleRadioChange}
                            />

                          </div>
                        </Form>
                        <Modal show={show} onHide={handleClose} centered className='custm-modal like-modal'>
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
                                            value={searchConnections}
                                            onChange={handleSearchChange}
                                          />
                                        </div>

                                        <h5>List Of Connections</h5>



                                        {myConnection && myConnection?.length > 0 ?
                                          (
                                            myConnection.map((conn, idd) => {
                                              const userIdAud = conn?.employerDetails?.user_id || conn?.jobSeekerDetails?.user_id;
                                              const isCheckedAud = audience.includes(userIdAud);

                                              return (
                                                <Form.Group className="custom-checkbox2" key={idd}>
                                                  <Form.Check
                                                    type="checkbox"
                                                    label={conn?.employerDetails?.company_name || conn?.jobSeekerDetails?.name}
                                                    ids={conn?.employerDetails?.user_id || conn?.jobSeekerDetails?.user_id}
                                                    checked={isCheckedAud}
                                                    onChange={(e) => handleCheckboxAudience(userIdAud, e.target.checked)}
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
                                    </Form>
                                  </div>

                                </div>
                              </div>
                            </div>
                          </Modal.Body>
                        </Modal>
                      </div>
                    </div>
                  </div>

                  {/* Category */}
                  <div
                    ref={imgSecRef2}
                    className={`img-sec audience-i ${isClicked2 ? 'clicked' : ''}`}
                    onClick={handleImgSecClick2}
                  >
                    <MdWidgets color="red" />
                    <p>{selectedLabelCategory || 'Category'}</p>
                    <div className="dropdown-main-radio category_radio_button">
                      <div className="inner-radio-btns">
                        <Form>
                          <div className="audience-radio">
                            <Form.Check
                              name="group2"
                              type="radio"
                              label="News"
                              id="radio-check22"
                              value="news"
                              defaultChecked='true'
                              checked={selectedLabelCategory === "news"}
                              onChange={handleRadioChange2}

                            />
                            <Form.Check
                              name="group2"
                              type="radio"
                              label="Achievements"
                              value='achievements'
                              id="radio-check23"
                              checked={selectedLabelCategory === "achievements"}

                              onChange={handleRadioChange2}
                            />
                            <Form.Check
                              name="group2"
                              type="radio"
                              label="Announcements"
                              value="announcements"
                              id="radio-check24"
                              checked={selectedLabelCategory === "announcements"}

                              onChange={handleRadioChange2}
                            />
                            <Form.Check
                              name="group2"
                              type="radio"
                              id="radio-check25"
                              label="Jobs"
                              value="jobs"
                              checked={selectedLabelCategory === "jobs"}

                              onChange={handleRadioChange2}
                            />

                          </div>
                        </Form>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  className="main_btn profile_setup_bottom_btn mt-0"
                  type="submit"
                  onClick={() => submitHandler(postContent)} 
                  disabled={isPostSubmit}
                >
                  Add Post
                </Button>
              </div>

              {images.length > 0 && (


                <div className='img-show-all'>
                  {images.map((image, index) => (
                    <img key={index} src={image} alt={`preview-${index}`} width="80" height="80" />
                  ))}
                </div>

              )}

              {videos.length > 0 && (
                <div className='img-show-all'>
                  {videos.map((video, index) => (
                    <div>
                      <ReactPlayer url={video} controls alt={`preview-${index}`} width={130} height={130} />
                    </div>
                  ))}
                </div>
              )}

            </div>
            {post?.length > 0 ?
              (
                post
                  .sort((a, b) => {
                    const aDate = parseRelativeTime(a.created_at);
                    const bDate = parseRelativeTime(b.created_at);
                    return bDate - aDate;
                  })
                  .slice(0, visiblePosts)
                  .map((postss, id) => {

                    return (
                      <div className="comm_form_border_box padd-custm-main mt-4" key={id}>
                        <div className="upper-figure-date-main d-flex justify-content-between">
                          <div className="inner-profile-box d-flex">
                            <figure className='prof-etxt-area' >
                              {postss?.user !== null ? (
                                <img src={postss?.user?.image ?? pofilelogo}
                                  alt={`Media ${id + 1}`}
                                  style={{cursor: 'pointer'}}
                                  onClick={()=>navigate(`${loginData?.type == 1 ? (loginData?.id == postss?.user_id ? '/jobseeker/profile' : '/view-profile') :  (loginData?.id == postss?.user_id ? '/employer/profile' : '/view-profileemp')}`, { state: { user_id: postss?.user_id, type: postss?.employer !== null ?  'employer' : 'job_seeker'} })}
                                />
                              )
                                : (
                                  <img src={postss?.employer?.image ?? pofilelogo} alt="" 
                                  style={{cursor: 'pointer'}}
                                  onClick={()=>navigate(`${loginData?.type == 1 ? (loginData?.id == postss?.user_id ? '/jobseeker/profile' : '/view-profile') :  (loginData?.id == postss?.user_id ? '/employer/profile' : '/view-profileemp')}`, { state: { user_id: postss?.user_id, type: postss?.employer !== null ?  'employer' : 'job_seeker'} })}
                                  />
                                )
                              }
                            </figure>
                            <div className="name-box">
                              <h3 style={{cursor: 'pointer'}} onClick={()=>navigate(`${loginData?.type == 1 ? (loginData?.id == postss?.user_id ? '/jobseeker/profile' : '/view-profile') :  (loginData?.id == postss?.user_id ? '/employer/profile' : '/view-profileemp')}`, { state: { user_id: postss?.user_id, type: postss?.employer !== null ?  'employer' : 'job_seeker'} })}>{postss?.user !== null ? postss?.user?.name : postss?.employer?.company_name}</h3>
                              <h6>{postss?.user !== null ? postss?.user?.location : postss?.employer?.headquarter_location}</h6>
                            </div>

                          </div>
                          <p className='minut-post'>{postss?.created_at}</p>
                        </div>
                        <div
                          className="content-post"
                          ref={(el) => (postRefs.current[id] = el)}
                        >
                          <p onClick={() => navigate(`/post-detail?post_id=${postss?.id}`, { state: { post: postss } })} style={{ cursor: 'pointer' }}>

                            {showMoreStates[id] ? parse(postss?.content) : parse(postss?.content.substring(0, 700))}

                            <button onClick={(e) => {
                              e.stopPropagation();
                              toggleShowMore(id, postRefs.current[id]);
                            }}
                              style={{ background: "none", border: "none", fontWeight: 400, fontFamily: "sans-serif", color: "rgba(69, 67, 68, 0.8)" }}>
                              {parse(postss?.content).length < 700 && (showMoreStates[id] ? 'show less' : '...see more')}
                            </button>
                          </p>
                        </div>
                        <div className="d-flex flex-wrap gap-3">
                          {
                            postss?.tagged_users_details != null &&
                            postss?.tagged_users_details?.map((tag, index) => {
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
                          {(postss.media && postss?.media?.length > 0) && (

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
                                {postss?.media?.map((mediaItem, index) => {
                                  return (
                                  <SwiperSlide>
                                    <div className="inner-body-all" onClick={() => navigate(`/post-detail?post_id=${postss?.id}`, { state: { post: postss } })} style={{ cursor: 'pointer' }}>
                                      <figure>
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
                                            playing={playingIndex === postss?.id} 
                                            onPlay={() => handlePlay(postss?.id)} 
                                            onPause={() => handlePause(postss?.id)}
                                            width='40%'
                                            height={70}
                                            margin='auto'
                                            />
                                            </div>
                                          )
                                        }
                                      </figure>
                                    </div>
                                  </SwiperSlide>
                                  )
                  })}

                              </Swiper>
                            </div>

                          )
                          }




                        </div>


                        <div className="like-comment-share">
                          <div className="inner-like-comnt d-flex">
                            <div className="like-main d-flex" >
                              <img
                                src={postss?.is_liked === true ? likeamin : unlikeamin}
                                alt="like-icon"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleLike(postss)}
                              />
                              <p
                              // onClick={handleShow}
                              // style={{ cursor: 'pointer' }}
                              >
                                <span>{postss?.likes_count > 0 && postss?.likes_count} </span>
                                {postss?.likes_count > 1 ? 'Likes' : 'Like'}
                              </p>
                            </div>

                            <div
                              className="like-main d-flex"
                              style={{ cursor: 'pointer' }}
                              onClick={() => navigate(`/post-detail`, { state: { post: postss } })}
                            >
                              <img src={comment} alt="" />
                              <p>
                                <span>{postss?.comments_count > 0 && postss?.comments_count} </span>
                                {postss?.comments_count > 1 ? 'Comments' : 'Comment'}
                              </p>
                            </div>
                          </div>
                          <div
                            className="like-main d-flex"
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              setShareLink(postss?.post_link);
                              setShow2(true);
                            }}
                          >
                            <img src={shares} alt="" />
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
                                                if(share.length > 0) {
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
              <h3 className="chat-amin-all" >No Post Available</h3>
            }

            <div className="text-center">
              {visiblePosts < post.length && (
                <button type="submit"
                  class="main_btn m-auto profile_setup_bottom_btn mt-3 btn btn-primary"
                  onClick={handleSeeMore}
                >
                  See More
                </button>
              )}

            </div>
          </div>
        </div>
      </div >
      <div className="slider-container">


        <div className="inner-div-slider-amin">







        </div>

      </div>
      <Footer />
    </>
  )
}

export default Home_Emp