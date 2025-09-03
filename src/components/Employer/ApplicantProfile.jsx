import React, { useState, useEffect } from 'react'
import Header_Emp from "./Header_Emp";
import { TbBriefcaseFilled } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa6";
import ribbon from '../../Assets/Images/recommendation 2.svg'
import rpo from '../../Assets/Images/hg.png'
import { HiMiniTrophy } from "react-icons/hi2";
import Form from 'react-bootstrap/Form';
import Loader from '../Loader';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment/moment';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from '../Footer'
import { Quill } from 'react-quill';
import { BASE_URL } from '../../API';
import { FaFileDownload } from 'react-icons/fa';

const Align = Quill.import("attributors/style/align");
Align.whitelist = ["left", "center", "right", "justify"];
Quill.register(Align, true);

function Profile_JS() {
    let token = localStorage.getItem('token')
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const location = useLocation()
    const [isLoading, setIsLoading] = useState(false);
    const [userDetails, setUserDetails] = useState(location.state?.data);
    const [resume, setResume] = useState(location.state?.resume);
    // const current = userDetails?.work_experience.filter(data => data.isCurrently === true)
    const current = userDetails?.work_experience;
    const { jobTypeDetails } = useSelector(
        (state) => state.jobTypeData
    );
    const { employerDetails } = useSelector((state) => state.employerData);

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);






    const getJobTypeNameById = (id) => {
        const jobType = jobTypeDetails?.find((job) => job.id == id);

        return jobType ? jobType.job_type : 'Job Type Not Found';
    }

    return (
        <>
            <Loader isLoading={isLoading} />
            <Header_Emp />
            <div className="container mt-5">
                <div className="comm_form_border_box padd-custm-main">
                    <div className="inner-my-profile d-flex justify-content-between">
                        <div className="my-profile-left d-flex">
                            <div className="profile-pic">


                                <figure className="profile-img-edit">
                                    <img src={userDetails?.image ? userDetails.image : rpo} alt="" />
                                </figure>
                            </div>
                            <div className="name-deginaton">
                                <h3>{userDetails?.name}</h3>
                                <p>{getJobTypeNameById(current[0]?.designation)}</p>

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
                            {
                                employerDetails?.user_data?.is_plan_active == 1 &&
                            <div className="first-occup d-flex">

                                <h6>Download Resume</h6>
                                <p>
                                    <a href={resume} download={`${resume.split("/").pop().replace('.pdf', '')}.pdf`} target="_blank">
                                        <div className="pdf_content_cstm">
                                            <FaFileDownload size={20} color="#1B6392" /> {' '}
                                            {`${resume.split("/").pop()}`}
                                        </div>
                                    </a>
                                </p>

                            </div>
                            }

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
                        <h3>Work experience</h3>
                        <div className="my-profile-exp padd-constrc pt-4 d-flex">
                            {userDetails?.work_experience && userDetails?.work_experience.map((work, key) =>
                                <>
                                    <TbBriefcaseFilled />
                                    < div className="right-name" key={key}>
                                        <h4>Jerry Construction LTD</h4>
                                        <div className="degi-nmae d-flex">
                                            <p>{work.designation} </p>
                                            <p>Full Time</p>
                                        </div>
                                        <div className="pres-year"><h6>{moment(work.start_date).format('MMM YYYY')}-{moment(work.end_date).format('MMM YYYY')}<span>{moment(work.end_date).diff(moment(work.start_date), 'years')} years</span></h6>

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
                            <div className="my-profile-exp pt-4 d-flex">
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
                        <h3>achievement</h3>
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
            </div >
            <Footer />
        </>
    )
}

export default Profile_JS