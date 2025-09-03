import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Header_emp from "../components/Employer/Header_Emp";
import Header_js from "../components/Job_Seeker/Header_JS";
import pofilelogo from "../Assets/Images/profile-logo.png";
import likeamin from "../Assets/Images/Frame (8).svg";
import share from "../Assets/Images/Vector (5).png";
import comment from "../Assets/Images/Frame (9).svg";
import postimg from "../Assets/Images/Placeholder image.png";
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
import card_img from "../Assets/Images/image_cs.png";
import pdfImg from "../Assets/Images/pdf.svg"
import { useForm } from "react-hook-form";
import { BASE_URL, CREATE_GROUP, GET_INDUSTRIES_LISTINGS, GET_JOB_TYPE_LISTINGS, GET_SKILLS_LISTINGS, GET_USER_CONNECTIONS } from "../API";
import axios from "axios";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import moment from "moment";
import { Controller } from "react-hook-form";
import { MultiSelect } from "react-multi-select-component";
import { Navigate, useLocation, useNavigate } from "react-router-dom";



function CreateGroup() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    trigger,
    clearErrors,
  } = useForm();

  let token = localStorage.getItem('token')
  const [isLoading, setIsLoading] = useState(false);
  const [allConnections, setAllConnections] = useState([]);
  const { jobTypeDetails } = useSelector((state) => state.jobTypeData);
  const [jobType, setJobType] = useState('');

  const [options, setOptions] = useState([]);
  const [skillList, setSkillList] = useState([]);
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();
  const { employerDetails, loading, error } = useSelector((state) => state.employerData);
  const { userDetails } = useSelector((state) => state.data);
  const [industryList, setIndustryList] = useState();
  const [jobTypeIndustryList, setjobTypeIndusrtryList] = useState();
  const location = useLocation();
  const navigateFrom = location.state.data;


  useEffect(() => {
    allConnectionsHandler();
    getIndustries();

    getSkills()
  }, [])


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

  // const getJobTypeNameById = (id) => {
  //   const jobType = jobTypeDetails?.find((job) => job?.id === id);

  //   return jobType ? jobType?.job_type : 'Job Type Not Found';
  // }

  const getJobTypeNameById = (id) => {
    const jobType = jobTypeDetails?.find((job) => job.id == id);
    return jobType ? jobType.job_type : 'Job Type Not Found';
  }

  const allConnectionsHandler = async () => {
    try {
      setIsLoading(true);
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.get(BASE_URL + GET_USER_CONNECTIONS, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setAllConnections(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }

  const getSkills = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_SKILLS_LISTINGS, {
        headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        const options = response.data.data.map((item) => ({
          label: item.skill,
          value: item.id,
        }));
        setOptions(options);
      } else if (response.data.code === 403 && response.data.status === false) {
        setSkillList(response.data.data);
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

  const addUsersHandler = async (userId) => {
    setSelected(preSelectedUser => {
      if (preSelectedUser.includes(userId)) {
        return preSelectedUser.filter(id => id !== userId)
      }

      return [...preSelectedUser, userId]
    });
  }

  const createGroupHandler = async (data) => {
    if (selected.length < 1) {
      toast.error("Atleast 1 user add in group");
      return
    }
    setIsLoading(true);
    const formData = new FormData();
    formData.append('name', data?.group_name);
    formData.append('description', data?.group_description);
    formData.append('skills', JSON.stringify(data?.skills));

    // selected.forEach(user => {
    //     formData.append('users', user);
    // });
    formData.append('users', JSON.stringify(selected));

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(BASE_URL + CREATE_GROUP, formData, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success("Group created successfully")
        // navigate("/jobseeker/home");
        navigate(navigateFrom == 'employer' ? '/employer/chats' : navigateFrom == 'jobseeker' ? '/jobseeker/chats' : null);
      } else if (response.data.code === 403 && response.data.status === false) {
        toast.error(response.data.error);
      }
    } catch (error) {

      if (error.response && error.response.data) {
        const errorMessage = error.response.data.error_description || "An error occurred";
        toast.error(errorMessage);
      } else {
        toast.error("An error occurred");
      }

    } finally {
      setIsLoading(false);
    }
  }


  const getJobTypeName = (jobs) => {
    // Ensure jobs is an array and is not empty
    if (!Array.isArray(jobs) || jobs.length === 0) return '-';

    // Filter and sort jobs based on 'isCurrently' and 'end_date'
    const job = [
      ...jobs?.filter(job => job.isCurrently === true),
      ...jobs?.filter(job => job.isCurrently === false)
        .sort((a, b) => moment(b.end_date).isBefore(moment(a.end_date)) ? -1 : 1)
    ];

    // Get the jobId from the first job
    const jobId = job[0]?.designation;
    if (!jobId) return '-'; // Return '-' if there's no jobId

    // Find the jobType based on jobId
    const jobType = jobTypeDetails?.find((job) => job.id == jobId);
    return jobType ? jobType.job_type : '-'; // Return job_type or '-' if not found
  }

  const getIndustryNameById = (id) => {
    const jobType = industryList?.find((job) => job.id == id);
    return jobType ? jobType.name : 'Job Type Not Found';
  };

  const getIndustryJobTypes = async (industry_id) => {
    if (!industry_id) {
      setjobTypeIndusrtryList()
      return
    }
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(BASE_URL + GET_JOB_TYPE_LISTINGS + `?industry_id=${industry_id}`, { headers });
      if (response.data.code === 200 && response.data.status === true) {
        setjobTypeIndusrtryList(response.data.data);


      } else if (response.data.code === 403 && response.data.status === false) {
        setjobTypeIndusrtryList(response.data.data);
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


  return (
    <>
      {userDetails ?
        (
          <Header_js />
        )
        :
        (
          <Header_emp />
        )
      }
      <Form className="container mt-5" onSubmit={handleSubmit(createGroupHandler)}>
        <h4 className="page_heading text-start mb-3">Add Group</h4>
        <div className="comm_form upload_resume_form">
          <div className="profile_setup_form_wrap">
            <div className="comm_form_border_box marg-b-create-g">
              <Row className="profile_setup_form_row">
                <Col md={6}>
                  <Form.Group className="cst_input_formGroup">
                    <Form.Label className="label-clas-comon">
                      Group name
                    </Form.Label>
                    <Form.Control
                      type="text"
                      className="input-comn-cls"
                      placeholder="Enter group name"
                      {...register("group_name", {
                        required: "This field is required",
                        // pattern: {
                        //   value: /^\S(.*\S)?$/,
                        //   message: "No blank spaces before or after text",
                        // },

                        minLength: {
                          value: 3,
                          message: "Group name must be at least 3 characters long",
                        },
                      })}
                    />
                    {errors.group_name && (
                      <span className="error">{errors.group_name.message}</span>
                    )}
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="cst_input_formGroup cst_multiSelect_formGroup">
                    <Form.Label className="label-clas-comon">
                      Select Skills/Interest
                    </Form.Label>
                    <Controller
                      name="skills"
                      control={control}
                      defaultValue={[]}
                      render={({ field }) => (
                        <MultiSelect
                          options={options}
                          value={skillList}
                          onChange={(value) => {
                            setSkillList(value);
                            field.onChange(value);
                          }}
                          labelledBy="Select"
                        />
                      )}
                      {...register("skills", {
                        required: "This field is required",
                      })}
                    />
                    {errors.skills && (
                      <span className="error">{errors.skills.message}</span>
                    )}
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group className="comn-class-inputs">
                    <Form.Label className="label-clas-comon">
                      Description
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      style={{ height: "133px", resize: "none" }}
                      placeholder="Enter Description"
                      {...register("group_description", {
                        required: "This field is required",
                        // pattern: {
                        //   value: /^\S(.*\S)?$/,
                        //   message: "No blank spaces before or after text",
                        // },

                        minLength: {
                          value: 30,
                          message: "Value must be at least 30 characters long",
                        },
                      })}
                    />
                    {errors.group_description && (
                      <span className="error">{errors.group_description.message}</span>
                    )}

                  </Form.Group>
                </Col>

              </Row>

            </div>
          </div>
        </div >


        <h4 className="page_heading text-start mb-3">Add Peoples</h4>
        <div className="comm_form_border_box padd-custm-main mt-4">
          <Row className="row comm_card_row">
            {
              allConnections.length > 0 ? allConnections.map((connection, id) => {

                return (

                  <Col md={3} className="comm_card_col comm_card_col2">
                    <div class="card">
                      <img src={connection?.jobSeekerDetails?.image || connection?.employerDetails?.image || card_img} className="card_img" alt="" style={{ cursor: 'pointer' }} />
                      <div class="card_content">
                        <div className="card_inner_cnt2">
                        <h3 className="title" >{connection?.jobSeekerDetails?.name || connection?.employerDetails?.company_name}</h3>
                        {connection?.jobSeekerDetails ?
                          (
                            <h3 className="designation">{getJobTypeName(connection?.jobSeekerDetails?.work_experience)}  </h3>
                          )
                          :
                          (
                            <h3 className="designation">{getIndustryNameById(connection?.employerDetails?.industry)}  </h3>

                          )
                        }
                        {/* <h3 className="designation"> */}
                        {/* {getJobTypeName(connection?.jobSeekerDetails)}  */}
                        {/* {getJobTypeNameById(connection?.jobSeekerDetails?.work_experience)}  */}

                        {/* </h3> */}

                        <h3 className="location_txt"> {connection?.jobSeekerDetails?.location || connection?.employerDetails?.headquarter_location} </h3>
                        {/* <p className="discrp">{connection?.jobSeekerDetails?.professional_summary}</p> */}
                        </div>
                        <Button
                          className="comm_inner_form_btn card_btn"
                          onClick={() => addUsersHandler(connection?.jobSeekerDetails?.user_id || connection?.employerDetails?.user_id)}
                        >
                          {selected.includes(connection?.jobSeekerDetails?.user_id || connection?.employerDetails?.user_id) ? 'Remove' : 'Add'}
                        </Button>
                      </div>
                    </div>
                  </Col>
                )
              }
              )
                :
                <h5 className="chat-amin-all mt-3">No Connections Found</h5>
            }

          </Row>
        </div>
        <div className="upper-cancel-save d-flex mb-5">
          <Button
            className="main_btn profile_setup_bottom_btn"
            type="submit"
          >
            Create Group
          </Button>
          <Button
            className="main_btn profile_setup_bottom_btn outline-btn"
            onClick={()=>navigate(navigateFrom == 'employer' ? '/employer/chats' : navigateFrom == 'jobseeker' ? '/jobseeker/chats' : null)}
          >
            Back
          </Button>
        </div>
      </Form >
    </>
  )
}

export default CreateGroup