import React, { useState, useEffect, useRef } from "react";
import Header_Emp from "./Header_Emp"
import Button from "react-bootstrap/Button";
import rpo from "../../Assets/Images/hg.png";
import Form from "react-bootstrap/Form";
import compny_img from "../../Assets/Images/company_image.png";
import pofilelogo from "../../Assets/Images/profile-logo.png";
import likeamin from "../../Assets/Images/Frame (8).svg";
import unlikeamin from '../../Assets/Images/Frame.png';
import shareImg from "../../Assets/Images/Vector (5).png";
import comment from "../../Assets/Images/Frame (9).svg";
import postimg from "../../Assets/Images/Placeholder image.png";
import { FaRegImage } from "react-icons/fa6";
import { RiVideoFill } from "react-icons/ri";
import { PiUsersFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { BASE_URL, CREATE_POST, DELETE_POST, GET_EMPLOYER_POSTS, GET_INDUSTRIES_LISTINGS, GET_POST_LIKE, GET_USER_CONNECTIONS, POST_SHARE, UPDATE_USER_IMAGE, UPLOAD_POST_FILE } from '../../API';
import Footer from '../Footer'
import { fetchEmployerDetails } from "../../store/actions/DataEmployer";
import { Modal } from 'react-bootstrap';
import { CiSearch } from "react-icons/ci";
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import { MdWidgets } from "react-icons/md";
import { Quill } from 'react-quill';
import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import parse from 'html-react-parser';
import ReactPlayer from "react-player";
import { RxCross2 } from "react-icons/rx";

const Align = Quill.import("attributors/style/align");
Align.whitelist = ["left", "center", "right", "justify"];
Quill.register(Align, true);

function EmployerProfile() {
  const loginData = useSelector((state) => state.data.loginData);
  let token = localStorage.getItem('token')
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, control, setValue, setError, trigger, clearErrors } = useForm();
  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const [industryList, setIndustryList] = useState();
  const [postContent, setPostContent] = useState("");
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [fileNames, setFileNames] = useState([]);
  const [mediaPath, setMediaPath] = useState([]);
  const imgSecRef = useRef(null);
  const [isClicked, setIsClicked] = useState(false);
  const [isClicked2, setIsClicked2] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('public');
  const [selectedLabelCategory, setSelectedLabelCategory] = useState('category');
  const [searchConnections2, setSearchConnections2] = useState("");
  const [audience, setAudience] = useState([]);
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);

  const [searchConnections, setSearchConnections] = useState("");
  const [myConnection, setMyConnection] = useState({})
  const [tags, setTags] = useState([]);
  const [employerPosts, setEmployerPosts] = useState([]);
  const [isLiked, setIsLiked] = useState({});
  const [shareLink, setShareLink] = useState(null)
  const [searchConnections3, setSearchConnections3] = useState("");
  const [share, setShare] = useState([]);
  const [copiedContent, setCopiedContent] = useState("");
  const [visiblePosts, setVisiblePosts] = useState(3);
  const [selectedTab, setSelectedTab] = useState("all_posts");
  const [showMoreStates, setShowMoreStates] = useState(Array(employerPosts.length).fill(false));
  const [currentPostId, setCurrentPostId] = useState(null);


  const modules = {
    toolbar: [
      ["bold", "italic"],
      [{ 'align': [] }],
    ],
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(fetchEmployerDetails());
    getIndustries()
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

  useEffect(() => {
    getEmployerPosts();
  }, [selectedTab]);

  useEffect(() => {
    allConnectionsHandler()
  }, [searchConnections])

  useEffect(() => {
    allConnectionsHandler()
  }, [searchConnections3])

  const handleSeeMore = () => {
    setVisiblePosts(prevState => prevState + 3)
  }

  const handleLike = (postss) => {
    const newLikedPosts = postss?.is_liked;
    setIsLiked(newLikedPosts);
    getPostLikes(postss?.id);
  };

  const toggleShowMore = (index) => {
    const updatedStates = [...showMoreStates];
    updatedStates[index] = !updatedStates[index];
    setShowMoreStates(updatedStates);
  };
  const handleClose3 = () => {
    setShow3(false);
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
        getEmployerPosts();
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

  const handleSearchChange3 = (e) => {
    setSearchConnections3(e.target.value);
  }

  const getEmployerPosts = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_EMPLOYER_POSTS, { headers });

      if (response.data.code === 200 && response.data.status === true) {
        if (selectedTab == "all_posts") {
          setEmployerPosts(response?.data?.data?.posts)
        }
        else if (selectedTab == "achievements") {
          setEmployerPosts(response?.data?.data?.achievement)
        }
        else if (selectedTab == "announcements") {
          setEmployerPosts(response?.data?.data?.announcement)
        }
        else if (selectedTab == "jobs") {
          setEmployerPosts(response?.data?.data?.jobs)
        }
        else if (selectedTab == "news") {
          setEmployerPosts(response?.data?.data?.news)
        }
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
  const allConnectionsHandler = async (id = null) => {
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      let url = BASE_URL + GET_USER_CONNECTIONS + `?search_text=${searchConnections}`;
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

  const handleClose = () => {
    if (audience?.length === 0) {
      setSelectedLabel('public')
    }
    setShow(false);

    setSearchConnections('')
    // setSelectedLabel("c");
  };
  const handleClose2 = () => {
    setSelectedLabel('category')
    setShow2(false);
  };
  const handleImgSecClick = () => {
    setIsClicked(!isClicked);
  };
  const handleImgSecClick2 = () => {
    setIsClicked2(!isClicked2);
  };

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
        getEmployerPosts();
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

  const [isPostSubmit, setIsPostSubmit] = useState(false);

  const uploadPostFile = async (e) => {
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

    const disallowedExtensions = ['jfif'];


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

  const handleRadioChange2 = (event) => {
    const value = event.target.value;
    setSelectedLabelCategory(value);
  };

  const handleCheckboxAudience = (userIdAud, isCheckedAud) => {
    if (isCheckedAud) {
      setAudience((prev) => [...prev, userIdAud]);
    } else {
      setAudience((prev) => prev.filter((id) => id !== userIdAud));
    }
  };

  const handleSearchChange = (e) => {
    setSearchConnections(e.target.value);
  }

  if (error) {
    toast.error(error);
    // return <div>Error: {error}</div>;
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
        dispatch(fetchEmployerDetails());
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
        setIndustryList(response.data.data);
        setValue('industry', employerDetails.industry)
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
        setAudience([]);
        // getPosts();
        getEmployerPosts();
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
        handleClose3();
        setIsLoading(false);
        toast.success(response.data.message);
        getEmployerPosts();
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
      <Header_Emp />

      <div className="container my-5">
        <div className="comm_form_border_box employer_profile_head_box">
          <figure className="emp_profile_head_img">
            <img src={employerDetails?.cover_image ? employerDetails.cover_image : compny_img} alt="" />
          </figure>
          <div className="cntnt_box">
            <div className="inner-my-profile d-flex justify-content-between">
              <div className="my-profile-left">
                <div className="profile-pic">
                  <figure className="profile-img-edit">
                    <img src={employerDetails?.image ? employerDetails.image : rpo} alt="" />
                  </figure>
                </div>
                <div className="name-deginaton">
                  <h3>{employerDetails?.company_name}</h3>
                  <p>{getIndustryNameById(employerDetails?.industry)}</p>
                  <Button
                    className="main_btn profile_setup_bottom_btn mt-0"
                    onClick={() => navigate('/employer/edit-profile')}
                  >
                    Edit Profile
                  </Button>
                </div>
              </div>
              <div className="occupation-al">
                <div className="first-occup d-flex">
                  <h6>Services</h6>
                  <p>{getIndustryNameById(employerDetails?.industry)} </p>
                </div>
                <div className="first-occup d-flex">
                  <h6>address</h6>
                  <p>{employerDetails?.headquarter_location}</p>
                </div>
                <div className="first-occup d-flex">
                  <h6>company size</h6>
                  <p>{employerDetails?.company_size}</p>
                </div>
                <div className="first-occup d-flex">
                  <h6>email address</h6>
                  <p>{employerDetails?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>company mission</h3>
            <p>
              {employerDetails?.company_mission}
            </p>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>company Value</h3>
            <p>
              {employerDetails?.company_value}
            </p>
          </div>
        </div>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <div className="profesion-summery">
            <h3>company culture</h3>
            <p>
              {employerDetails?.company_culture}
            </p>
          </div>
        </div>

        <div className="employer_tabs_divider"></div>

        <div className="comm_form_border_box connection_tabs_wrap emplopyer_profile_tabs">
          <nav className="employe-profil-nav">
            <div
              className="nav nav-tabs connection_tabs"
              id="nav-tab"
              role="tablist"
            >
              <button
                className="nav-link active"
                id="nav-home-tab"
                data-bs-toggle="tab"
                data-bs-target="#nav-home"
                type="button"
                role="tab"
                aria-controls="nav-home"
                aria-selected="true"
                onClick={() => {
                  setSelectedTab("all_posts");
                  setVisiblePosts(3);
                }}
              >
                all posts
              </button>
              <button
                className="nav-link"
                id="nav-profile-tab"
                data-bs-toggle="tab"
                // data-bs-target="#nav-profile"
                data-bs-target="#nav-home"
                type="button"
                role="tab"
                aria-controls="nav-profile"
                aria-selected="false"
                onClick={() => setSelectedTab("news")}
              >
                news
              </button>
              <button
                className="nav-link"
                id="nav-profile-tab"
                data-bs-toggle="tab"
                // data-bs-target="#nav-profile"
                data-bs-target="#nav-home"
                type="button"
                role="tab"
                aria-controls="nav-profile"
                aria-selected="false"
                onClick={() => setSelectedTab("achievements")}
              >
                achievements
              </button>
              <button
                className="nav-link"
                id="nav-profile-tab"
                data-bs-toggle="tab"
                // data-bs-target="#nav-profile"
                data-bs-target="#nav-home"
                type="button"
                role="tab"
                aria-controls="nav-profile"
                aria-selected="false"
                onClick={() => setSelectedTab("announcements")}
              >
                announcements
              </button>
              <button
                className="nav-link"
                id="nav-profile-tab"
                data-bs-toggle="tab"
                // data-bs-target="#nav-profile"
                data-bs-target="#nav-home"
                type="button"
                role="tab"
                aria-controls="nav-profile"
                aria-selected="false"
                onClick={() => setSelectedTab("jobs")}
              >
                jobs
              </button>
            </div>
          </nav>
        </div>

        <div className="comm_form_border_box padd-custm-main">
          <div className="upper-profle-text-area d-flex ">
            <figure className="prof-etxt-area">
              <img src={employerDetails?.image ? employerDetails?.image : pofilelogo} alt="" />
            </figure>
            <Form.Group
              className="form-main-big borde-main-rr"
              controlId="exampleForm.ControlTextarea1"
            >
              {/* <Form.Control
                as="textarea"
                placeholder="Add a post and writing to engage your connections"
                style={{ height: "159px", resize: "none" }}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              /> */}
              <ReactQuill
                as="textarea"
                style={{ height: "159px", resize: "none" }}
                placeholder="Add a post and writing to engage your connections"
                value={postContent}
                onChange={setPostContent}
                theme="snow"
                modules={modules}
                preserveWhitespace={true}
              />

            </Form.Group>
          </div>
          <div className="upper-btn-main-scg d-flex align-items-center">
            <div className="last-photo-video d-flex">
              <div className="img-sec photo-i" onClick={() => document.getElementById('photo-upload').click()}>
                <FaRegImage />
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
                  // style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0 }}
                  id="video-upload"
                />
                <p>Video</p>

                {/* <label htmlFor="video-upload">Upload Video</label> */}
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
                                            <Form.Group className="custom-checkbox2">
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
                          id="radio-check24"
                          label="Achievements"
                          value='achievements'
                          checked={selectedLabelCategory === "achievements"}

                          onChange={handleRadioChange2}
                        />
                        <Form.Check
                          name="group2"
                          id="radio-check25"
                          type="radio"
                          label="Announcements"
                          value="announcements"
                          checked={selectedLabelCategory === "announcements"}

                          onChange={handleRadioChange2}
                        />
                        <Form.Check
                          name="group2"
                          type="radio"
                          id="radio-check26"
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


            <div>
              {images.map((image, index) => (
                <img key={index} src={image} alt={`preview-${index}`} width="100" height="100" />
              ))}
            </div>

          )}

          {videos.length > 0 && (
            <div>
              {videos.map((video, index) => (
                <div>
                  <ReactPlayer url={video} controls alt={`preview-${index}`} width={130} height={130} />
                </div>
              ))}
            </div>
          )}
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
                (employerPosts && employerPosts.length > 0) ?
                  employerPosts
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
                                <img src={post?.employer?.image || pofilelogo} alt="" />
                              </figure>
                              <div className="name-box">
                                <h3>{post?.employer?.company_name}</h3>
                                <h6>{post?.employer?.headquarter_location}</h6>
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
                          {/* <div className="hastag d-flex">
                          <h6>#Plumbering</h6>
                          <h6>#Plumbering</h6>
                          <h6>#Working</h6>
                        </div> */}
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
                                  setCurrentPostId(post?.id);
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
                {visiblePosts < employerPosts.length && (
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
      </div>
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
  );
}

export default EmployerProfile;
