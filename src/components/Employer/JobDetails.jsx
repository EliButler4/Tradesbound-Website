import React, { useEffect, useState } from 'react'
import Header_Emp from './Header_Emp'
import Button from "react-bootstrap/Button";
import { TbBriefcaseFilled } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa6";
import ribbon from '../../Assets/Images/recommendation 2.svg'
import rpo from '../../Assets/Images/hg.png'
import { HiMiniTrophy } from "react-icons/hi2";
import Form from 'react-bootstrap/Form';
import { PiPencilSimpleLine } from "react-icons/pi";
import { useLocation, useNavigate } from 'react-router-dom';
import { BASE_URL, CREATE_CONNECTION_AUTOMATIC, GET_JOB_APPLICANTS, UPDATE_JOB_APPLICANTS_STATUS } from '../../API';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';

function JobDetails() {
    const location = useLocation()
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false);
    let token = localStorage.getItem("token");
    const [jobApplicants, setJobDetail] = useState()
    const [data, setData] = useState(location.state.data)
    const [selectedValues, setSelectedValues] = useState({});
    const [status, setStatus] = useState({});
    const jobId = location?.state?.data;
    const [filterJobDetail, setFilterJobDetail] = useState('');

    const { jobTypeDetails } = useSelector((state) => state.jobTypeData)
    const { employerDetails} = useSelector((state) => state.employerData)

    useEffect(() => {
        window.scrollTo(0, 0)
        getJobDetails()
    }, [])

    const getJobTypeNameById = (id) => {
        const jobType = jobTypeDetails.find((job) => job.id == id);
        return jobType ? jobType.job_type : 'Job Type Not Found';
    };

    const getJobDetails = async (filter) => {
        const status = filter ? filter : ''
        setIsLoading(true);
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };
            const response = await axios.get(BASE_URL + GET_JOB_APPLICANTS + `?job_id=${data.id || jobId}&status=${status}`, { headers });
            if (response.data.code === 200 && response.data.status === true) {
                setJobDetail(response.data.data)
            } else if (response.data.code === 403 && response.data.status === false) {
                toast.error(response.data.error);
                setJobDetail(response.data.data)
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

    const jobStatusUpdate = async (user_id, status) => {
        const DATA = {
            'job_id': data.id,
            'user_id': user_id,
            'status': status,
        }
        setSelectedValues({
            ...selectedValues,
            [data.id]: status
        });
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                // 'Content-Type': 'multipart/form-data',
            };
            const response = await axios.post(BASE_URL + UPDATE_JOB_APPLICANTS_STATUS, DATA, { headers: headers });
            if (response.data.code === 200 && response.data.status === true) {
                toast.success(response.data.message)
                getJobDetails(filterJobDetail);
            }
            else if (response.data.code === 403 && response.data.status === false) {
                toast.error(response.data.error)
            }
        }
        catch (error) {
            {
                if (error.response && error.response.data) {
                    const errorMessage = error.response.data.error_description;
                    toast.error(errorMessage);
                }
            }
        } finally {
            setIsLoading(false)
        }
    }

    const makeConnectionHandler = async (user_id) => {
        try {
            const formData = new FormData();
            formData.append("connection_id", user_id);
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };
            const response = await axios.post(BASE_URL + CREATE_CONNECTION_AUTOMATIC, formData, { headers: headers });
            if (response.data.code === 200 && response.data.status === true) {
                toast.success(response?.data?.message)
                navigate("/employer/chats");
            }
            else if (response.data.code === 403 && response.data.status === false) {
                toast.error(response.data.error)
            }
        }
        catch (error) {
            {
                if (error.response && error.response.data) {
                    const errorMessage = error.response.data.error_description;
                    toast.error(errorMessage);
                }
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>

            <Header_Emp />
            <div className="container job-manage-employee">
                <div className="comm_form_border_box padd-custm-main">
                    <div className="inner-my-profile d-flex justify-content-between">
                        <div className="my-profile-left d-flex">
                            <div className="profile-pic border-main-brief mb-0">
                                <TbBriefcaseFilled />
                                {/* <figure className="profile-img-edit">
                                    <img src={rpo} alt="" />
                                </figure> */}
                            </div>
                            <div className="name-deginaton">
                                <h3>{data?.company_name}</h3>
                                <p>
                                    {data?.skills && data.skills.map((skill, key) => skill.label).join(', ')}

                                </p>
                                <Button
                                    className="main_btn profile_setup_bottom_btn mt-0"
                                    onClick={() => navigate('/employer/edit-job', { state: { data: data } })}
                                >
                                    Edit Job Post
                                </Button>

                            </div>



                        </div>
                        <div className="occupation-al">
                            <div className="first-occup d-flex">

                                <h6>Requirement</h6>
                                <p>{getJobTypeNameById(data?.job_title)}</p>

                            </div>
                            <div className="first-occup d-flex">

                                <h6>Company</h6>
                                <p>{data?.company_name}</p>

                            </div>
                            <div className="first-occup d-flex">

                                <h6>Address</h6>
                                <p>{data?.location}</p>

                            </div>
                            <div className="first-occup d-flex">

                                <h6>Job Posted</h6>
                                <p>{data?.created_at}</p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="about-job-head-pumb">
                    <h3>About the job</h3>
                </div>
                <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                        <h5>Job Description</h5>
                        <p>{data?.description}</p>
                    </div>
                </div>
                <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                        <h5>Responsibilities:</h5>
                        <ul>
                            {data?.responsibilities && data.responsibilities.map((data, key) =>
                                <li key={key}>
                                    {data.responsibility}
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
                <div className="comm_form_border_box padd-custm-main mt-4">
                    <div className="profesion-summery">
                        <h5>Benefits:</h5>
                        <ul>
                            {data?.benefits && data.benefits.map((data, key) =>
                                <li key={key}>
                                    {data.benefit}
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
                <div className="about-job-head-pumb d-flex">
                    <h3 className='m-0'>list of applicants applied</h3>
                    <div className="filter-application">
                        <Form.Select aria-label="Default select example" onChange={(event) => {
                            getJobDetails(event.target.value);
                            setFilterJobDetail(event.target.value);
                        }
                        }>
                            <option value="">Filter</option>
                            <option value="applied">Applied</option>
                            <option value="approved">Approved</option>
                            <option value="reject">Reject</option>
                            <option value="in-review">In-Review</option>
                        </Form.Select>
                    </div>
                </div>

                <div className="list-aprover">
                    {jobApplicants && jobApplicants.length > 0 ? jobApplicants.map((job, key) =>
                        // job?.user_detail?.work_experience.filter(data => data.isCurrently === true);
                        <div className="job-plumb-upper row row-gap-4" style={{ cursor: "pointer" }}>
                            <div className="col-md-9">
                                <div className="upper-main-flex-aprove-not">
                                    <div className="my-profile-exp d-flex">
                                        <div className="img-job-aplied" onClick={() => navigate('/employer/applicant-profile', { state: { data: job?.user_detail } })}>
                                            <figure>
                                                <img src={job?.user_detail.image} alt="" />
                                            </figure>
                                        </div>
                                        <div className="right-name">
                                            <h4 onClick={() => navigate('/employer/applicant-profile', { state: { data: job?.user_detail, resume: job?.resume } })}>{job?.user_detail.name}</h4>
                                            <div className="pres-year">
                                                <h6>{getJobTypeNameById(job?.user_detail?.work_experience.filter(currentJob => currentJob?.isCurrently).map(currentJob => currentJob.designation))}</h6>
                                            </div>
                                            <p className='numb-disc-plum'>{job?.user_detail?.professional_summary}</p>
                                            {
                                                employerDetails?.user_data?.is_plan_active == 1 &&
                                                <div className="numb-application">
                                                    <Button
                                                        className="main_btn profile_setup_bottom_btn mt-0"
                                                        onClick={() => makeConnectionHandler(job?.user_id)}
                                                    >
                                                        Message
                                                    </Button>
                                                </div>
                                            }
                                        </div>
                                    </div>


                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="aprove-not">
                                    <div className="aplication-apriv">
                                        <h6>Application Status</h6>
                                        <Form.Select aria-label="Default select example" value={job?.status} onChange={(event) => jobStatusUpdate(job?.user_detail.user_id, event.target.value)} >
                                            <option value="applied">Applied</option>
                                            <option value="approved">Approved</option>
                                            <option value="reject">Reject</option>
                                            <option value="in-review">In-Review</option>
                                        </Form.Select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : <p className="no_data_text">No Data</p>}

                </div>


            </div>
        </>
    )
}

export default JobDetails