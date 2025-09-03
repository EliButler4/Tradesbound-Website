import React from 'react'
import Form from 'react-bootstrap/Form';
import Header from '../components/Header'
import Header_JS from '../components/Job_Seeker/Header_JS'
import Header_Emp from '../components/Employer/Header_Emp'
import pofilelogo from '../Assets/Images/profile-logo.png'
import likeamin from '../Assets/Images/Frame (8).svg'
import share from '../Assets/Images/Vector (5).png'
import comment from '../Assets/Images/Frame (9).svg'
import postimg from '../Assets/Images/Placeholder image.png'
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import { RiVideoFill } from "react-icons/ri";
import { FaTag } from "react-icons/fa6";
import { PiUsersFill } from "react-icons/pi";
import { ImProfile } from "react-icons/im";
import { IoChevronDownOutline } from "react-icons/io5";
import Footer from '../components/Footer';
import { useSelector } from 'react-redux';

function Home() {
   
    const loginData = useSelector((state) => state.data.loginData);
 
    return (
        <>
            {/* {loginData?.type === 1 ? <Header_JS /> : <Header_Emp />} */}
            {/* <Header_JS/> */}
            <Header_Emp />
            <div className="container mt-5">
                <div className="row">
                    <div className="col-md-3">
                        <div className="posit-stick">
                            <div className="comm_form_border_box  padd-custm-main pt-3 p-0">
                                <div className="profile-img">
                                    <figure className='porfile-img-main'>
                                        <img src={pofilelogo} alt="" />
                                    </figure>
                                    <div className="padd-comn border-b">
                                        <h4>Alex Martin</h4>
                                        <h6>plumber</h6>
                                        <p>California, USA</p>
                                    </div>

                                    <div className="connection-left border-b">
                                        <div className="inner-connec d-flex">
                                            <p>Connections</p>
                                            <h6>25</h6>
                                        </div>
                                    </div>
                                    <div className="about-alex padd-comn border-b">
                                        <h6>About Alex</h6>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                                    </div>
                                    <div className="create-resume d-flex padd-comn">
                                        <ImProfile />
                                        <h6>Create Resume</h6>
                                    </div>
                                </div>
                            </div>


                            <div className="comm_form_border_box  padd-custm-main pt-3 mt-3 p-0">
                                <div className="about-alex padd-comn border-b">
                                    <h6>Groups</h6>
                                    <ul>
                                        <li className='list-group-m'>
                                            <PiUsersFill />
                                            <p>group 1</p>
                                        </li>
                                        <li className='list-group-m'>
                                            <PiUsersFill />
                                            <p>group 1</p>
                                        </li>
                                        <li className='list-group-m'>
                                            <PiUsersFill />
                                            <p>group 1</p>
                                        </li>

                                    </ul>
                                    <div className="seemore">
                                        <p>Show More <IoChevronDownOutline />
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                    <div className="col-md-9">
                        <div className="comm_form_border_box padd-custm-main">
                            <div className="upper-profle-text-area d-flex ">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <Form.Group className="form-main-big" controlId="exampleForm.ControlTextarea1">
                                    <Form.Control as="textarea" placeholder='Add a post and writing to engage your connections' rows={3} />
                                </Form.Group>
                            </div>
                            <div className="upper-btn-main-scg d-flex align-items-center">
                                <div className="last-photo-video d-flex">
                                    <div className="img-sec photo-i">
                                        <FaRegImage />
                                        <p>photo</p>
                                    </div>
                                    <div className="img-sec video-i">
                                        <RiVideoFill />
                                        <p>Video</p>
                                    </div>
                                    <div className="img-sec audience-i">
                                        <PiUsersFill />
                                        <p>audience</p>
                                    </div>
                                    <div className="img-sec cnnect-i">
                                        <FaTag />
                                        <p>tagConnections</p>
                                    </div>
                                </div>

                                <Button
                                    className="main_btn profile_setup_bottom_btn mt-0"
                                    type="submit"
                                >
                                    Add Post
                                </Button>
                            </div>
                        </div>
                        <div className="comm_form_border_box padd-custm-main mt-4">
                            <div className="inner-profile-box d-flex">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <div className="name-box">
                                    <h3>Jaydon Dokidis</h3>
                                    <h6>California, USA</h6>
                                </div>

                            </div>
                            <div className="content-post">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it.</p>
                            </div>
                            <div className="hastag d-flex">
                                <h6>#Plumbering</h6>
                                <h6>#Plumbering</h6>
                                <h6>#Working</h6>
                            </div>
                            <div className="img-post">
                                <figure>
                                    <img src={postimg} alt="" />
                                </figure>


                            </div>

                            <div className="like-comment-share">
                                <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                        <img src={likeamin} alt="" />
                                        <p><span>96</span> Likes</p>
                                    </div>
                                    <div className="like-main d-flex">
                                        <img src={comment} alt="" />
                                        <p><span>16</span> Comments</p>
                                    </div>
                                </div>
                                <div className="like-main d-flex">
                                    <img src={share} alt="" />
                                    <p>Share</p>
                                </div>
                            </div>


                        </div>
                        <div className="comm_form_border_box padd-custm-main mt-4">
                            <div className="inner-profile-box d-flex">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <div className="name-box">
                                    <h3>Jaydon Dokidis</h3>
                                    <h6>California, USA</h6>
                                </div>

                            </div>
                            <div className="content-post">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it.</p>
                            </div>
                            <div className="hastag d-flex">
                                <h6>#Plumbering</h6>
                                <h6>#Plumbering</h6>
                                <h6>#Working</h6>
                            </div>
                            <div className="img-post">
                                <figure>
                                    <img src={postimg} alt="" />
                                </figure>


                            </div>
                            <div className="like-comment-share">
                                <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                        <img src={likeamin} alt="" />
                                        <p><span>96</span> Likes</p>
                                    </div>
                                    <div className="like-main d-flex">
                                        <img src={comment} alt="" />
                                        <p><span>16</span> Comments</p>
                                    </div>
                                </div>
                                <div className="like-main d-flex">
                                    <img src={share} alt="" />
                                    <p>Share</p>
                                </div>
                            </div>
                        </div>
                        <div className="comm_form_border_box padd-custm-main mt-4">
                            <div className="inner-profile-box d-flex">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <div className="name-box">
                                    <h3>Jaydon Dokidis</h3>
                                    <h6>California, USA</h6>
                                </div>

                            </div>
                            <div className="content-post">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it.</p>
                            </div>
                            <div className="hastag d-flex">
                                <h6>#Plumbering</h6>
                                <h6>#Plumbering</h6>
                                <h6>#Working</h6>
                            </div>
                            <div className="img-post">
                                <figure>
                                    <img src={postimg} alt="" />
                                </figure>


                            </div>
                            <div className="like-comment-share">
                                <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                        <img src={likeamin} alt="" />
                                        <p><span>96</span> Likes</p>
                                    </div>
                                    <div className="like-main d-flex">
                                        <img src={comment} alt="" />
                                        <p><span>16</span> Comments</p>
                                    </div>
                                </div>
                                <div className="like-main d-flex">
                                    <img src={share} alt="" />
                                    <p>Share</p>
                                </div>
                            </div>
                        </div>
                        <div className="comm_form_border_box padd-custm-main mt-4">
                            <div className="inner-profile-box d-flex">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <div className="name-box">
                                    <h3>Jaydon Dokidis</h3>
                                    <h6>California, USA</h6>
                                </div>

                            </div>
                            <div className="content-post">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it.</p>
                            </div>
                            <div className="hastag d-flex">
                                <h6>#Plumbering</h6>
                                <h6>#Plumbering</h6>
                                <h6>#Working</h6>
                            </div>
                            <div className="img-post">
                                <figure>
                                    <img src={postimg} alt="" />
                                </figure>


                            </div>
                            <div className="like-comment-share">
                                <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                        <img src={likeamin} alt="" />
                                        <p><span>96</span> Likes</p>
                                    </div>
                                    <div className="like-main d-flex">
                                        <img src={comment} alt="" />
                                        <p><span>16</span> Comments</p>
                                    </div>
                                </div>
                                <div className="like-main d-flex">
                                    <img src={share} alt="" />
                                    <p>Share</p>
                                </div>
                            </div>
                        </div>
                        <div className="comm_form_border_box padd-custm-main mt-4">
                            <div className="inner-profile-box d-flex">
                                <figure className='prof-etxt-area'>
                                    <img src={pofilelogo} alt="" />
                                </figure>
                                <div className="name-box">
                                    <h3>Jaydon Dokidis</h3>
                                    <h6>California, USA</h6>
                                </div>

                            </div>
                            <div className="content-post">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it.</p>
                            </div>
                            <div className="hastag d-flex">
                                <h6>#Plumbering</h6>
                                <h6>#Plumbering</h6>
                                <h6>#Working</h6>
                            </div>
                            <div className="img-post">
                                <figure>
                                    <img src={postimg} alt="" />
                                </figure>


                            </div>
                            <div className="like-comment-share">
                                <div className="inner-like-comnt d-flex">
                                    <div className="like-main d-flex">
                                        <img src={likeamin} alt="" />
                                        <p><span>96</span> Likes</p>
                                    </div>
                                    <div className="like-main d-flex">
                                        <img src={comment} alt="" />
                                        <p><span>16</span> Comments</p>
                                    </div>
                                </div>
                                <div className="like-main d-flex">
                                    <img src={share} alt="" />
                                    <p>Share</p>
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

export default Home