import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import NavDropdown from 'react-bootstrap/NavDropdown';
import pofilelogo from '../../Assets/Images/profile-logo.png'
import chat from '../../Assets/Images/chat.png'
import { CiSearch } from "react-icons/ci";
import { AiFillHome } from "react-icons/ai";
import { PiUsersFill } from "react-icons/pi";
import { BsFillBriefcaseFill } from "react-icons/bs";
import { IoNotifications } from "react-icons/io5";
import Loader from '../Loader';
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployerDetails } from '../../store/actions/DataEmployer';
import axios from 'axios';
import { BASE_URL, GET_USER_PROFILE } from '../../API';
import { fetchUserDetails, reset } from '../../store/actions/Data';
import { fetchJobTypes, resetJobTypeData } from '../../store/actions/JobType';
import { BsFillChatLeftDotsFill } from "react-icons/bs";
import Pusher from 'pusher-js'

let pusher;
function Header() {
  const key = process.env.REACT_APP_PUSHER_KEY;      
  const cluster = process.env.REACT_APP_PUSHER_CLUSTER; 
  const navigate = useNavigate()
  const location = useLocation();
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const { userDetails, loading, error } = useSelector((state) => state.data);
  const getLinkClass = (path) => location.pathname === path ? 'active' : '';
  if (!pusher) {
    pusher = new Pusher(key, {
        cluster: cluster,
        encrypted: true,
        debug: true,
        forceTLS: true,
    });
  }

  useEffect(() => {
      if(location.pathname != '/jobseeker/chats') {
        userOfflineStatus();
      }
  }, []);

  const userOfflineStatus = (text) => {
      const channel = pusher.subscribe(`chat`);
   
           channel.bind('App\\Events\\UserOffline', (e) => {
               console.log("e message in header => ", e)
           });
     
       return () => {
         channel.unbind('App\\Events\\UserOffline');
          pusher.unsubscribe('chat');
       };
  }

  useEffect(() => {
    dispatch(fetchUserDetails())
    dispatch(fetchJobTypes())
  }, [dispatch]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  }


  const params = window.location.href;
  const isSearchPage = params.includes('/search-page?search=');
  if (!isSearchPage) {
    localStorage.removeItem('searchQuery');
  }

  const handleSearchClick = () => {
    if (searchQuery.trim() !== "") {
      localStorage.setItem("searchQuery", searchQuery)
      navigate(`/search-page?search=${searchQuery}`);
    }
  }
  const getSearchQuery = localStorage.getItem("searchQuery", searchQuery);


  const logoutHandler = () => {
     userOfflineStatus();
    localStorage.removeItem('token')
    localStorage.removeItem(`isLiked_${userDetails?.id}`);  // Assuming you store likes by user ID
    dispatch(reset())
    toast.success('Logged out Sucessfully')
    navigate('/login')
  }

  return (<>
    <Loader isLoading={loading} />
    <header>
      <nav className="navbar navbar-expand-lg navbar-job-seeker mt-0">
        <div className="container p-0">
          <div className="welcom-upper w-100 d-flex">

            <div className="logo-mainhead d-flex">
              {/* <img src={schoollogo} alt="" /> */}
              <h2 className='loo-clas-head' onClick={() => navigate("/jobseeker/home")} style={{ cursor: 'pointer' }}>Logo</h2>
            </div>

            <div className="search-main-head " >
              <Form.Control
                type="text"
                placeholder="Search for anything..."
                defaultValue={getSearchQuery ?? searchQuery}
                onChange={handleSearchChange}
                className="search-any-thing"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSearchClick();
                  }
                }}
              />
              <CiSearch
                onClick={handleSearchClick}
                style={{ cursor: 'pointer' }}
              />
            </div>

            <div className="dropdowns-nav-admin align-items-center d-flex">
              {userDetails?.resume_details ?
                <button className='create-resume comn-outline-btn' onClick={() => navigate('/jobseeker/edit-resume', { state: { data: userDetails.resume_details } })} >Edit Resume</button> :
                <button className='create-resume comn-outline-btn' onClick={() => navigate('/jobseeker/create-resume')} >Create Resume</button>
              }
              <div className="upper-profile-logo-drop d-flex align-items-center">
                <figure className='profie-img-head'>
                  <img src={userDetails?.image ? userDetails?.image : pofilelogo} alt="" />
                </figure>
                <NavDropdown title={userDetails?.name} id="basic-nav-dropdown" className='profile-name-nav'>
                  <NavDropdown.Item onClick={() => navigate('/jobseeker/profile')}>
                    My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={() =>
                    userDetails.resume_details === '' ? navigate('/jobseeker/create-resume') :
                      navigate('/jobseeker/edit-resume', { state: { data: userDetails.resume_details } })} >
                    My Resume
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={() => navigate('/jobseeker/my-job-applied')}>My Jobs</NavDropdown.Item>

                  <NavDropdown.Item onClick={() => navigate('/change-password')}>
                    Change Password
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={() => logoutHandler()}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </div>

              {/* <div className="notifi-icon-na d-flex">
                <img src={logout} alt="" />
                <Link>Log out</Link>
              </div> */}

            </div>
          </div>

        </div>
      </nav>
      <div className="back-links-main d-flex justify-content-center">

        <Link to="/jobseeker/home" className={getLinkClass('/jobseeker/home')}>
          <div className="class-manage-li d-flex">
            <AiFillHome />
            <p>Home</p>
          </div>
        </Link>

        <Link to="/jobseeker/myconnections" className={getLinkClass('/jobseeker/myconnections')} >
          <div className="class-manage-li d-flex">
            <PiUsersFill />

            <p>my connections</p>
          </div>
        </Link>
        <Link to="/jobseeker/jobs" className={getLinkClass('/jobseeker/jobs')}>
          <div className="class-manage-li d-flex">
            <BsFillBriefcaseFill />
            <p>jobs</p>
          </div>
        </Link>
        <Link to="/jobseeker/notification" className={getLinkClass('/jobseeker/notification')}>
          <div className="class-manage-li d-flex">
            <IoNotifications />

            <p>Notifications</p>
          </div>
        </Link>
        <Link to="/jobseeker/chats" className={getLinkClass('/jobseeker/chats')}>
          <div className="class-manage-li d-flex">
          <BsFillChatLeftDotsFill size={18}/>          
          <p>messages</p>
          </div>
        </Link>
      </div>
    </header>
  </>
  )
}

export default Header