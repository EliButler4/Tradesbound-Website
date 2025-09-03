import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import NavDropdown from 'react-bootstrap/NavDropdown';
import notify from '../Assets/Images/notify.png'
import pofilelogo from '../Assets/Images/profile-logo.png'
import classimg from '../Assets/Images/class.svg'
import classimg2 from '../Assets/Images/class1.svg'
import outlin from '../Assets/Images/wee.svg'
import music from '../Assets/Images/lesson.png'
import chat from '../Assets/Images/chat.png'
import logout from '../Assets/Images/Group 1.svg'
import { CiSearch } from "react-icons/ci";
import { AiFillHome } from "react-icons/ai";
import { PiUsersFill } from "react-icons/pi";
import { BsFillBriefcaseFill } from "react-icons/bs";
import { IoNotifications } from "react-icons/io5";
import Loader from './Loader';
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux';

function Header() {
  const navigate = useNavigate()
  const location = useLocation();
  const dispatch = useDispatch()
  const { userDetails, loading } = useSelector((state) => state.data);
  const getLinkClass = (path) => location.pathname === path ? 'active' : '';


  const logoutHandler = () => {
    localStorage.removeItem('token')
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
              <h2 className='loo-clas-head'>Logo</h2>
            </div>

            <div className="search-main-head ">
              <Form.Control
                type="text"
                placeholder="Search for anything..."
                className="search-any-thing"
                onClick={()=> navigate('/search-page')}
                onKeyDown={ (e)=> {
                  if (e.key === 'Enter') {
                    navigate('/search-page')
                  }
                }}
              />
              <CiSearch />
            </div>

            <div className="dropdowns-nav-admin align-items-center d-flex">
              <button className='create-resume comn-outline-btn'>Create Resume</button>
              <div className="upper-profile-logo-drop d-flex align-items-center">
                <figure className='profie-img-head'>
                  <img src={userDetails?.image ? userDetails?.image : pofilelogo} alt="" />
                </figure>
                <NavDropdown title={userDetails?.name} id="basic-nav-dropdown" className='profile-name-nav'>
                  <NavDropdown.Item onClick={() => navigate('/jobseeker/profile')}>My Profile</NavDropdown.Item>
                  <NavDropdown.Item onClick={() => navigate('/jobseeker/profile')}>
                    My Resume
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3">My Jobs</NavDropdown.Item>

                  <NavDropdown.Item onClick={()=>navigate('/change-password')}>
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
        <Link to="/" className={getLinkClass('/')}>
          <div className="class-manage-li d-flex">
            <img src={chat} alt="" />
            <p>messages</p>
          </div>
        </Link>
      </div>
    </header>
  </>
  )
}

export default Header