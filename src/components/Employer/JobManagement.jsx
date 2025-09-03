import React, { useState, useEffect } from 'react'
import Button from "react-bootstrap/Button";
import Header_Emp from './Header_Emp'
import Footer from '../../components/Footer'
import { TbBriefcaseFilled } from "react-icons/tb";
import { useNavigate } from 'react-router-dom';
import { BASE_URL, GET_JOBS } from '../../API';
import axios from 'axios';
import { toast } from 'react-toastify'
import Loader from "../Loader";
import { useSelector } from 'react-redux';


function JobManagement() {
  let token = localStorage.getItem('token')
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);
  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData)
  const [jobs, setjobs] = useState([]);

const getJobTypeNameById = (id) => {
  const jobType = jobTypeDetails.find((job) => job.id === id);
  return jobType ? jobType.job_type : 'Job Type Not Found';
};

  useEffect(() => {
    // window.scrollTo(0,0)
    getJobs()
  }, [])

  const getJobs = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOBS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setjobs(response.data.data)
      }
      else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error)
      }
    }
    catch (error) {
      {
        if (error.response && error.response.data) {
          const errorMessage = error.response.data.error_description || "An error occurred";
          toast.error(errorMessage);
        } else {
          toast.error("An error occurred");
        }
      }
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <>
      <Header_Emp />
      <section>
        <div className="container">
          <div className="job-manage-employee">
            <div className="head-job-manage-ep d-flex">
              <h3>Job management</h3>
              <Button className="main_btn d-inline-block" onClick={() => navigate('/employer/create-job')} >
                Create job
              </Button>
            </div>
            {jobs && jobs.length > 0 ? jobs.map((job, key) =>
              <div className="job-plumb-upper">
                <div className="my-profile-exp d-flex" key={key}>
                  <TbBriefcaseFilled />
                  <div className="right-name" style={{ cursor: 'pointer' }} onClick={() => navigate('/employer/job-details', { state: { data: job } })}>
                    <h4>{getJobTypeNameById(job.job_title)}</h4>
                    <div className="pres-year">
                      <h6>{job.location}</h6>
                    </div>
                    <p className='numb-disc-plum'>{job.description}</p>
                    <div className="numb-application">
                      <p>
                        Number of applicants: <span>{job.total_applicants}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="no_data_text">No Data</p>
            )}
          </div>

        </div>


      </section>
      <Footer />
    </>
  )
}

export default JobManagement