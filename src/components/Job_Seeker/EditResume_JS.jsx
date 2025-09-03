import React, { useEffect, useState } from "react";
import Header_JS from '../../components/Job_Seeker/Header_JS'
import Button from "react-bootstrap/Button";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import {
  BASE_URL,
  RESUME_DELETE,
} from "../../API";
import Modal from "react-bootstrap/Modal";
import { FaEye } from "react-icons/fa";
import { useSelector } from "react-redux";
import moment from "moment";
import Footer from '../../components/Footer';
import html2pdf from "html2pdf.js";

function EditResume() {
  const [show, setShow] = useState(false);
  let token = localStorage.getItem("token");
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { jobTypeDetails } = useSelector(
    (state) => state.jobTypeData
  );

  const { userDetails } = useSelector((state) => state.data);
  const current = userDetails?.work_experience.filter(
    (data) => data.isCurrently === true
  );
  const [data, setData] = useState(userDetails?.resume_details);


  const downloadPDF = () => {
    const element = document.getElementById("resume-content");

    const options = {
      margin: 0.5,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 }, // High resolution for better quality
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().from(element).set(options).save();
  };

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);

    return jobType ? jobType.job_type : 'Job Type Not Found';
  }
  useEffect(() => {
    if (!userDetails.resume_details) {
      navigate("/jobseeker/home");
    }
  }, []);

  const deleteResume = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        BASE_URL + RESUME_DELETE + `?resume_id=${data.id}`,null,
        {
          headers,
        }
      );
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message);
        navigate("/jobseeker/home");
      } else if (response.data.code === 403 && response.data.status === false) {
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

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Header_JS />
      <div className="container job-manage-employee">
        <div className="page_top_head d-flex justify-content-between align-items-center">
          <h4 className="page_heading text-start">Edit Resume</h4>
          <div className="preview-modal">
            <p className="prev-btn-resume" onClick={handleShow}>
              <FaEye />
              Preview
            </p>

            <Modal
              className="modal-resume"
              show={show}
              onHide={handleClose}
              animation={true}
              centered>
              <Modal.Header
                className="border-0 p-0 btn-clode"
                closeButton></Modal.Header>
              <Modal.Body className="p-0">
                <div className="upper-head-resume-show">
                  <div id="resume-content">
                    <div className="head-wrapper-resume d-flex">
                      <div className="inner-name-dsc-resume">
                        <h2>{data?.name}</h2>
                        <p>{data?.professional_summary}</p>
                      </div>
                      <div className="detail-resume-address">
                        <p>{data?.location}</p>
                        <p>{data?.email}</p>
                        <p>{data?.phone_number}</p>
                      </div>
                    </div>
                    <div className="experience-resume">

                      {data?.work_experience?.length > 0 ? (
                        data?.work_experience?.map((experience, key) => (
                          <div className="inner-work-education" key={key}>
                            <h6>Experience</h6>
                            <h4>
                              {experience?.company_name}<span>{getJobTypeNameById(experience?.designation)}</span>
                            </h4>
                            <div className="date-location  d-flex justify-content-between align-items-center">
                              <h5>{moment(experience?.start_date).format('MMM YYYY')} - {experience?.isCurrently ? 'Present' : moment(experience.end_date).format('MMM YYYY')}</h5>
                              <p>{experience?.location}</p>
                            </div>
                            <p className="text-main-resume-educa">
                              {experience?.description}
                            </p>
                          </div>
                        ))
                      ) : (
                        <></>
                      )}

                      {data?.education?.length > 0 ? (
                        data?.education.map((education, key) => (
                          <div className="inner-work-education" key={key}>
                            <h6>Education</h6>
                            <h4>{education.degree}</h4>
                            <div className="date-location education-locati gap-4  d-flex justify-content-start align-items-center">
                              <h5>{education.start_date} - {education.end_date}</h5>
                              <p>{education.school_name}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <></>
                      )}
                      <div className="inner-work-education marg-b-main-resume">
                        <h6>Skills</h6>
                        <h4>{data?.skills?.length > 0 ? (
                          data?.skills.map((skill, key) => skill.label).join(', ')
                        ) : (
                          <></>
                        )}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="upper-cancel-save d-flex justify-content-center">
                    <Button
                      onClick={downloadPDF}
                      className="main_btn profile_setup_bottom_btn mt-0"
                      type="submit">
                      Download Resume
                    </Button>
                  </div>
                </div>
              </Modal.Body>
            </Modal>
          </div>
        </div>

        <div className="comm_form_border_box padd-custm-main">
          <div className="inner-my-profile d-flex justify-content-between">
            <div className="my-profile-left">
              <div className="name-deginaton">
                <h3>{data?.name}</h3>
                <p> {data?.professional_summary}</p>
                <div className="d-flex gap-4 two_btns_combo my_reusme_edit_btns">
                  <Button
                    className="main_btn profile_setup_bottom_btn mt-0"
                    type="button"
                    onClick={() =>
                      navigate("/jobseeker/update-resume", {
                        state: { data: data },
                      })
                    }>
                    edit
                  </Button>

                  <Button
                    className="seconday_btn mt-0"
                    type="button"
                    onClick={() => deleteResume()}>
                    delete
                  </Button>
                </div>
              </div>
            </div>
            <div className="occupation-al">
              <div className="first-occup d-flex">
                <h6>Job Title</h6>
                <p>{getJobTypeNameById(current[0]?.designation)}</p>
              </div>
              <div className="first-occup d-flex">
                <h6>Address</h6>
                <p>{data?.location}</p>
              </div>
              <div className="first-occup d-flex">
                <h6>Contact Number</h6>
                <p>{data?.phone_number}</p>
              </div>
              <div className="first-occup d-flex">
                <h6>Email Address</h6>
                <p>{data?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default EditResume;
