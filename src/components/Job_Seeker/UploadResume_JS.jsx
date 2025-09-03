import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import rpo from "../../Assets/Images/hg.png";
import Header_JS from "../../components/Job_Seeker/Header_JS";
import pofilelogo from "../../Assets/Images/profile-logo.png";
import likeamin from "../../Assets/Images/Frame (8).svg";
import share from "../../Assets/Images/Vector (5).png";
import comment from "../../Assets/Images/Frame (9).svg";
import postimg from "../../Assets/Images/Placeholder image.png";
import { FaRegImage } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import { RiVideoFill } from "react-icons/ri";
import { FaTag } from "react-icons/fa6";
import { PiUsersFill } from "react-icons/pi";
import { ImProfile } from "react-icons/im";
import { IoChevronDownOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa6";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import bag from "../../Assets/Images/bag.png";
import pdfImg from "../../Assets/Images/pdf.svg";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import axios from "axios";
import { APPLY_NOW, BASE_URL, UPLOAD_FILE } from "../../API";
import Loader from "../Loader";
import { useSelector } from "react-redux";

function UploadResume() {
  let token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const autoCompleteRef = useRef();
  const inputRef = useRef();
  const optionss = {
    // componentRestrictions: { country: "US" },
    fields: ["address_components", "geometry", "icon", "name"],
  };
  useEffect(() => {
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      optionss
    );
    autoCompleteRef.current.addListener("place_changed", () => {
      const place = autoCompleteRef.current.getPlace();
      if (place?.geometry) {
        const locationDetails = {
          name: place.name,
          address: place.formatted_address,
          latitude: place.geometry.location.lat(),
          longitude: place.geometry.location.lng(),
          addressComponents: place.address_components,
        };
        const len = locationDetails?.addressComponents?.length;
        // setValue("location", locationDetails?.address);
        setValue("location", inputRef.current.value);
        clearErrors("location");
      } else {
        console.log("No details available for the selected place.");
      }
    });
  }, [optionss]);
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    trigger,
    clearErrors,
  } = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const [selectedOption, setSelectedOption] = useState("upload");

  const [resume, setResume] = useState();
  const [coverLetter, setCoverLetter] = useState();
  const [previewPdfFile, setPreviewPdfFile] = useState(null);
  const [previewCoverPdfFile, setPreviewCoverPdfFile] = useState(null);
  const location = useLocation();
  const { jobTypeDetails, loadingg, errorr } = useSelector((state) => state.jobTypeData);
  const [data, setData] = useState(location.state?.data);
  const { userDetails, loading, error } = useSelector((state) => state.data);
  const [jobTypeName, setJobTypeName] = useState("");
  const [jobId, setJobId] = useState(data.job_title);
  const [resumeFilename, setResumeFilename] = useState("");
  const [resumeCovername, setResumeCovername] = useState("");

  const onDropUserResume = async (acceptedFiles) => {

    if (acceptedFiles.length > 1) {
      toast.error("Only one file can be uploaded.");
      return;
    }

    const file = acceptedFiles[0];
    if (file.type !== "application/pdf" || file.size > 2 * 1024 * 1024) {
      toast.error("Only PDF files under 2MB are allowed.");
      return;
    }
    setResumeFilename(acceptedFiles?.[0].path);

    setPreviewPdfFile(URL.createObjectURL(file));
    clearErrors("image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "pdf");

    try {
      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.code === 200) {
        setResume(response.data.path);
      } else {
        toast.error(response.data.error);
      }
    } catch (error) {
      toast.error(
        error.response?.data.error_description || "An error occurred"
      );
    }
  };
  const onDropUserCover = async (acceptedFiles) => {

    if (acceptedFiles.length > 1) {
      toast.error("Only one file can be uploaded.");
      return;
    }

    const file = acceptedFiles[0];
    setResumeCovername(acceptedFiles?.[0].name);
    if (file.type !== "application/pdf" || file.size > 2 * 1024 * 1024) {
      toast.error("Only PDF files under 2MB are allowed.");
      return;
    }

    setPreviewCoverPdfFile(URL.createObjectURL(file));
    clearErrors("image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "pdf");

    try {
      const response = await axios.post(BASE_URL + UPLOAD_FILE, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.code === 200) {
        // toast.success(response.data.message);
        setCoverLetter(response.data.path);
      } else {
        toast.error(response.data.error);
      }
    } catch (error) {
      toast.error(
        error.response?.data.error_description || "An error occurred"
      );
    }
  };
  const {
    getRootProps: getRootPropsResume,
    getInputProps: getInputPropsResume,
  } = useDropzone({
    onDrop: onDropUserResume,
  });
  const { getRootProps: getRootPropsCover, getInputProps: getInputPropsCover } =
    useDropzone({
      onDrop: onDropUserCover,
    });

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);

    return jobType ? jobType.job_type : "Job Type Not Found";
  };

  const submitHandler = async (Data) => {
    Data.job_id = data.id;
    if (selectedOption === "upload") {
      if (resume == undefined) {
        toast.error('Please upload resume.');
        return
      }
      Data.resume = resume;
      if (coverLetter == undefined) {
        toast.error('Please upload cover letter.');
        return
      }
      Data.coverLetter = coverLetter;
    }
    if (selectedOption === "template") {
      if (userDetails.resume_details == "") {
        toast.error('Please create resume first.');
        return
      }
      Data.resume = userDetails.resume_details.pdf;
    }

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(BASE_URL + APPLY_NOW, Data, {
        headers: headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message);
        navigate("/jobseeker/jobs");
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

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  return (
    <>
      <Loader isLoading={isLoading} />
      <Header_JS />
      <div className="container job-manage-employee">
        <div className="row">
          {/* <div className="col-md-3">
            <div className="posit-stick">
              <div className="comm_form_border_box  padd-comn">
                <div className="profile-img">
                  <h3 className="create-jobkey-head">Create Job Alert</h3>
                  <h6 className="create-jobkey-text">
                    Create a job alert now and never miss a job
                  </h6>
                  <div className="">
                    <Form.Group
                      controlId="formGridEmail"
                      className="comn-class-inputs mb-4">
                      <Form.Control
                        type="email"
                        placeholder="Enter Job Keyword"
                      />
                    </Form.Group>
                  </div>
                  <Button
                    className="main_btn profile_setup_bottom_btn justify-content-center w-100 mw-100 mt-0"
                    type="button">
                    Create Job Alert
                  </Button>
                </div>
              </div>
            </div>
          </div> */}
          <div className="col-md-12">
            <div className="comm_form_box_wrapper">
              <div className="comm_form_border_box padd-custm-main">
                <div className="inner-my-profile d-flex justify-content-between">
                  <div className="my-profile-left d-flex">
                    <div className="profile-pic mb-0">
                      <figure className="profile-img-edit">
                        <img src={rpo} alt="" />
                      </figure>
                    </div>
                    <div className="name-deginaton">
                      <h3>{getJobTypeNameById(data.job_title)}</h3>
                      <p>{data?.company_name}</p>
                      <ul className="d-flex align-items-center gap-3 flex-wrap skill_cst_ul">
                        {data?.skills &&
                          data.skills.map(
                            (skill, key) =>
                              key < 3 && (
                                <li className="skill_cst_li">{skill.label}</li>
                              )
                          )}
                        {data?.skills.length > 3 ? (
                          <h6 className="show_more_skill_li">
                            + {data.skills.length - 3} More
                          </h6>
                        ) : (
                          <></>
                        )}
                      </ul>
                    </div>
                  </div>
                  <div className="occupation-al">
                    <div className="first-occup d-flex">
                      <h6>Requirement </h6>
                      <p>{getJobTypeNameById(data.job_title)}</p>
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
              <Form
                className="comm_form upload_resume_form"
                onSubmit={handleSubmit(submitHandler)}>
                <div className="profile_setup_form_wrap">
                  {/* comm_form_border_box start here  */}
                  <div className="comm_form_border_box">
                    <h4 className="comm_sub_heading">Basic Details</h4>

                    <Row className="profile_setup_form_row">
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Name
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter name"
                            {...register("name", {
                              required: "This field is required",
                              // pattern: {
                              //   value: /^\S(.*\S)?$/,
                              //   message: "No blank spaces before or after text",
                              // },
                              maxLength: {
                                value: 50,
                                message: "Value cannot exceed 50 characters",
                              },
                              minLength: {
                                value: 3,
                                message:
                                  "Value must be at least 3 characters long",
                              },
                            })}
                          />
                          {errors.name && (
                            <span className="error">{errors.name.message}</span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Location
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className="input-comn-cls"
                            placeholder="Enter Location"
                            {...register("location", {
                              required: "This field is required",
                              // pattern: {
                              //   value: /^\S(.*\S)?$/,
                              //   message: "No blank spaces before or after text",
                              // },

                              minLength: {
                                value: 3,
                                message:
                                  "Value must be at least 3 characters long",
                              },
                            })}
                            ref={inputRef}
                            onKeyDown={handleKeyDown}
                          />
                          {errors.location && (
                            <span className="error">
                              {errors.location.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Phone number
                          </Form.Label>
                          <Form.Control
                            type="number"
                            className="input-comn-cls"
                            placeholder="Enter phone number"
                            {...register("phone_number", {
                              required: "This field is required",
                              // pattern: {
                              //   value: /^\S(.*\S)?$/,
                              //   message: "No blank spaces before or after text",
                              // },
                              maxLength: {
                                value: 50,
                                message: "Value cannot exceed 50 characters",
                              },
                              minLength: {
                                value: 3,
                                message:
                                  "Value must be at least 3 characters long",
                              },
                            })}
                          />
                          {errors.phone_number && (
                            <span className="error">
                              {errors.phone_number.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            email address
                          </Form.Label>
                          <Form.Control
                            type="email"
                            className="input-comn-cls"
                            placeholder="email@example.com"
                            {...register("email", {
                              required: "This field is required",
                              pattern: {
                                value:
                                  /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                                message: "Invalid email address",
                              },
                            })}
                          />
                          {errors.email && (
                            <span className="error">{errors.email.message}</span>
                          )}
                        </Form.Group>
                      </Col>
                      <hr className="upload_form_hr" />
                      <h4 className="comm_sub_heading">Choose an option:</h4>
                      <Col
                        md={12}
                        className={
                          selectedOption === "upload"
                            ? "hide-attach"
                            : "hide-cover"
                        }>
                        <Form.Group className="cst_input_formGroup ">
                          <Form.Label className="label-clas-comon"></Form.Label>
                          {["radio"].map((type) => (
                            <div
                              key={`inline-${type}`}
                              className="upload_resume_radio_btns">
                              <Form.Check
                                inline
                                label="Upload resume"
                                name="group1"
                                type={type}
                                id={`inline-${type}-1`}
                                className="custom-radio"
                                checked={selectedOption === "upload"}
                                onClick={() => setSelectedOption("upload")}
                              />
                              <Form.Check
                                inline
                                label="Pre-designed template"
                                name="group1"
                                type={type}
                                id={`inline-${type}-2`}
                                className="custom-radio"
                                checked={selectedOption === "template"}
                                onClick={() => setSelectedOption("template")}
                              />
                            </div>
                          ))}
                          <Form.Group className="cst_input_formGroup hide-cov-main">
                            <div
                              {...getRootPropsResume({
                                className: "dropzone",
                              })}
                              style={{
                                border: "2px dashed #ccc",
                                padding: "20px",
                                borderRadius: "5px",
                                textAlign: "center",
                                cursor: "pointer"
                              }}>
                              <input {...getInputPropsResume({ accept: ".ppt" })} />
                              <i class="fa-solid fa-cloud-arrow-up"></i>
                              <p>
                                Drag and Drop here <br /> or <br />
                                select files
                              </p>
                              {errors.audio && (
                                <span className="error">
                                  {errors.audio.message}
                                </span>
                              )}
                            </div>
                            <Form.Group className="cst_input_formGroup ">
                              {previewPdfFile ? (
                                <div className="d-flex align-items-center gap-3 pdf_icon_list">
                                  <img src={pdfImg} alt="" />
                                  <a
                                    href={previewPdfFile}
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    {" "}
                                    <p className="file_name">
                                      <span>{resumeFilename}</span>
                                    </p>{" "}
                                  </a>{" "}
                                </div>
                              ) : (
                                ""
                              )}
                            </Form.Group>
                          </Form.Group>
                        </Form.Group>

                        <hr className="upload_form_hr" />

                        <div className="hide-cov-main">
                          <h4 className="comm_sub_heading">Cover Letter</h4>
                          <Form.Group className="cst_input_formGroup">
                            <div
                              {...getRootPropsCover({
                                className: "dropzone",
                              })}
                              style={{
                                border: "2px dashed #ccc",
                                padding: "20px",
                                borderRadius: "5px",
                                textAlign: "center",
                                cursor: "pointer"
                              }}>
                              <input {...getInputPropsCover({ accept: ".ppt" })} />
                              <i class="fa-solid fa-cloud-arrow-up"></i>
                              <p>
                                Drag and Drop here <br /> or <br />
                                select files
                              </p>
                              {errors.audio && (
                                <span className="error">
                                  {errors.audio.message}
                                </span>
                              )}
                            </div>
                            <Form.Group className="cst_input_formGroup ">
                              {previewCoverPdfFile ? (
                                <div className="d-flex align-items-center gap-3 pdf_icon_list">
                                  <img src={pdfImg} alt="" />
                                  <a
                                    href={previewCoverPdfFile}
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    {" "}
                                    <p className="file_name">
                                      <span>{resumeCovername}</span>
                                    </p>{" "}
                                  </a>{" "}
                                </div>
                              ) : (
                                ""
                              )}
                            </Form.Group>
                          </Form.Group>
                        </div>

                        <div className="atach-m">
                          <h4 className="comm_sub_heading">Attachments</h4>
                          <Form.Group className="cst_input_formGroup ">
                            {userDetails.resume_details.pdf ? (
                              <div className="d-flex align-items-center gap-3 pdf_icon_list">
                                <img src={pdfImg} alt="" />
                                <p className="file_name">
                                  <span>My resume</span>.pdf
                                </p>
                              </div>
                            ) : (
                              <h4>Please create resume first.</h4>
                            )}
                          </Form.Group>
                        </div>
                      </Col>
                    </Row>

                    <Button className="main_btn" type="submit">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UploadResume;
