import React, { useEffect, useRef, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Container } from "react-bootstrap";
import { FaPlus } from "react-icons/fa";
import Footer from "../Footer";
import Header_Emp from "./Header_Emp";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  BASE_URL,
  CREATE_JOB,
  GET_JOB_TYPE_LISTINGS,
  GET_SKILLS_LISTINGS,
} from "../../API";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../Loader";
import { useSelector } from "react-redux";
import { MultiSelect } from "react-multi-select-component";

function CreateJob() {
  let token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [jobTypeList, setjobTypeList] = useState();
  const [SkillList, setSkillList] = useState();
  const [selected, setSelected] = useState([]);
  const [options, setOptions] = useState([]);
  const autoCompleteRef = useRef();
  const inputRef = useRef();
  const optionss = {
    fields: ["address_components", "geometry", "icon", "name"],
  };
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
    defaultValues: {
      responsibilities: [{ responsibility: "" }],
      benefits: [{ benefit: "" }],
    },
  });
  const { employerDetails, loading, error } = useSelector(
    (state) => state.employerData
  );
  useEffect(() => {
    autoCompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      optionss
    );

    autoCompleteRef.current.addListener('place_changed', () => {
      const place = autoCompleteRef.current.getPlace();
      if (place?.geometry) {
        const locationDetails = {
          name: place.name,
          address: place.formatted_address,
          latitude: place.geometry.location.lat(),
          longitude: place.geometry.location.lng(),
          addressComponents: place.address_components,
        };
        const len = locationDetails?.addressComponents?.length
        setValue('location', inputRef.current.value);
        setValue('address1', locationDetails?.addressComponents[1]?.long_name)
        setValue('postal_code', locationDetails?.addressComponents[len - 1]?.long_name);
        setValue('country', locationDetails?.addressComponents[len - 2]?.long_name);
        setValue('state', locationDetails?.addressComponents[len - 3]?.long_name);
        clearErrors('location')
        clearErrors('address1')
        clearErrors('postal_code')
        clearErrors('country')
        clearErrors('state')
      } else {
      }
    });
  }, [optionss]);
  useEffect(() => {
    window.scrollTo(0, 0);
    getJobTypes();
  }, []);

  // const {
  //   fields: skillFields,
  //   append: apendSkill,
  //   remove: removeSkill,
  // } = useFieldArray({
  //   control,
  //   name: "skills",
  // });

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  const {
    fields: responsibilityFields,
    append: apendResponsibility,
    remove: removeResponsibility,
  } = useFieldArray({
    control,
    name: "responsibilities",
  });

  const {
    fields: benifitFields,
    append: apendbenifit,
    remove: removebenifit,
  } = useFieldArray({
    control,
    name: "benefits",
  });

  const submitHandler = async (data) => {

    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.post(BASE_URL + CREATE_JOB, data, {
        headers: headers,
      });
      if (response.data.code === 200 && response.data.status === true) {
        toast.success(response.data.message);
        navigate("/employer/job-manangement");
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
  const getJobTypes = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        BASE_URL +
        GET_JOB_TYPE_LISTINGS +
        `?industry_id=${employerDetails.industry}`,
        { headers }
      );
      if (response.data.code === 200 && response.data.status === true) {
        setjobTypeList(response.data.data);
      } else if (response.data.code === 403 && response.data.status === false) {
        setjobTypeList(response.data.data);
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
  const getSkills = async (jobTitleId) => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const response = await axios.get(
        BASE_URL +
        GET_SKILLS_LISTINGS +
        `?industry_id=${employerDetails.industry}&jobtype_id=${jobTitleId}`,
        { headers }
      );
      if (response.data.code === 200 && response.data.status === true) {
        const options = response.data.data.map((item) => ({
          label: item.skill,
          value: item.id,
        }));
        setOptions(options);
        setSkillList(response.data.data);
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
  const handleJobTitleChange = async (jobTitleId) => {
    if (jobTitleId) {
      getSkills(jobTitleId);
      clearErrors('job_title')
    } else {
      setSkillList([]);
    }
  };
  return (
    <>
      <Loader isLoading={isLoading} />
      <Header_Emp />
      <div className="comm_page_layout">
        <Container>
          <h4 className="page_heading text-left">Create Job</h4>
          <Form className="comm_form" 
          onSubmit={handleSubmit(submitHandler)}
          >
            <div className="profile_setup_form_wrap">
              {/* comm_form_border_box start here  */}
              <div className="comm_form_border_box">
                <h4 className="comm_sub_heading">Role Requirements</h4>
                <Row className="profile_setup_form_row">
                  <Col md={6}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                        Job title
                      </Form.Label>
                      <Form.Select
                        {...register("job_title", {
                          required: "This field is required",
                        })}
                        onChange={(e) => handleJobTitleChange(e.target.value)}>
                        <option value="">Select</option>
                        {jobTypeList && jobTypeList.length > 0 ? (
                          jobTypeList.map((item, key) => (
                            <option key={key} value={item.id}>
                              {item.job_type}
                            </option>
                          ))
                        ) : (
                          <></>
                        )}
                      </Form.Select>
                      {errors.job_title && (<span className="error">{errors.job_title.message}</span>)}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                        Job Type
                      </Form.Label>
                      <Form.Select
                        {...register("job_type", {
                          required: "This field is required",
                        })}>
                        <option value="">Select</option>
                        <option value="Full-Time">Full-Time</option>
                        <option value="Part-Time">Part-Time</option>
                        <option value="Remote">Remote</option>
                        <option value="Hybrid">Hybrid</option>
                      </Form.Select>
                      {errors.job_type && (
                        <span className="error">{errors.job_type.message}</span>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                        Experience Level
                      </Form.Label>
                      <Form.Select
                        {...register("experience_level", {
                          required: "This field is required",
                        })}>
                        <option value="">Select</option>
                        <option value="No-Experience">No-Experience (0 years of experience)</option>
                        <option value="Entry-Level">Entry-Level (1-2 years of experience)</option>
                        <option value="Mid-Level">Mid-Level (2-7 years of experience)</option>
                        <option value="High-Level">High-Level (7+ years of experience)</option>
                      </Form.Select>
                      {errors.experience_level && (
                        <span className="error">{errors.experience_level.message}</span>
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
                            message: "Value must be at least 3 characters long",
                          },
                        })}
                        onKeyDown={handleKeyDown}
                        ref={inputRef} 
                        />
                      {errors.location && (
                        <span className="error">{errors.location.message}</span>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                      Total Positions Open
                      </Form.Label>
                      <Form.Control
                        type="number"
                        className="input-comn-cls"
                        placeholder="Enter Total Positions Open"
                        {...register("total_applicants", {
                          required: "This field is required",
                          pattern: {
                            value: /^\d+$/, // Allows only numeric characters (no whitespace)
                            message: "Only numbers are allowed, and no white spaces",
                          },
                          validate: {
                            isPositive: value => parseInt(value, 10) >= 1 || "Please enter a value of at least 1",

                          },
                          minLength: {
                            value: 1,
                            message: "Value must be at least 1 characters long",
                          },
                          maxLength: {
                            value: 4,
                            message: "Value can't be greater than 4 characters long",
                          }
                        })}
                      />
                      {errors.total_applicants && (
                        <span className="error">
                          {errors.total_applicants.message}
                        </span>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                        Company Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        className="input-comn-cls"
                        placeholder="Enter Company Name"
                        {...register("company_name", {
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
                            message: "Value must be at least 3 characters long",
                          },
                        })}
                      />
                      {errors.company_name && (
                        <span className="error">
                          {errors.company_name.message}
                        </span>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group className="cst_input_formGroup cst_multiSelect_formGroup">
                      <Form.Label className="label-clas-comon">Skills</Form.Label>
                      <Controller
                        name="skills"
                        control={control}
                        defaultValue={null}
                        render={({ field }) => (
                          <MultiSelect
                            options={options}
                            value={selected}
                            onChange={(value) => {
                              setSelected(value);
                              field.onChange(value);
                            }}
                            labelledBy="Select" />
                        )}
                        {...register("skills", {
                          required: "This field is required"
                        })}
                      />
                      {errors.skills && (<span className="error">{errors.skills.message}</span>
                      )}
                    </Form.Group>
                  </Col>
                  {/* {skillFields.map((item, index) =>
                    <>
                      <Col md={12} key={index}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">Skill</Form.Label>
                          <Controller
          name={`skills.${index}.skill`}
          control={control}
          defaultValue={[]}
          rules={{ required: 'This field is required' }}
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <MultiSelect
              options={options}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              ref={ref}
              labelledBy="Select skills"
              // You can customize styles if needed
              overrideStrings={{
                selectSomeItems: 'Select skills',
                allItemsAreSelected: 'All skills are selected',
                selectAll: 'Select All',
                clearSearch: 'Clear Search',
              }}
            />
          )}
        />
                          {errors.skills?.[index]?.skill && (<span className="error">{errors.skills?.[index]?.skill.message}</span>)}
                        </Form.Group>
                      </Col>
                      {skillFields.length > 1 && (
                        <Col md={12}>
                          <Button type="button" className="comm_inner_form_btn" onClick={() => removeSkill(index)}>Remove Skill</Button>
                        </Col>
                      )}
                    </>
                  )} */}
                  {/* <Col md={12}>
                    <Button
                      type="button"
                      className="comm_inner_form_btn"
                      onClick={() => apendSkill({ skill: "" })}>
                      <FaPlus color="#1B6392" fontSize="18px" /> Add Skill
                    </Button>
                  </Col> */}
                </Row>
              </div>

              {/* general descriptions start here  */}

              <div className="comm_form_border_box">
                <h4 className="comm_sub_heading">general descriptions</h4>
                <Row className="profile_setup_form_row">
                  <Col md={12}>
                    <Form.Group className="cst_input_formGroup">
                      <Form.Label className="label-clas-comon">
                        Description
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        className="input-comn-cls"
                        placeholder={"Enter Description"}
                        style={{ height: "189px", resize: "none" }}
                        {...register("description", {
                          required: "This field is required",
                          // pattern: {
                          //   value: /^[^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+(?:[\s][^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+)*$/,
                          //   message: "Special characters are not allowed and spaces are not allowed at the start or end",
                          // },
                          validate: {
                            noLeadingOrTrailingSpaces: value => {
                              return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                            },
                          },
                          maxLength: {
                            value: 500,
                            message: "Value cannot exceed 500 characters",
                          },
                          minLength: {
                            value: 10,
                            message:
                              "Value must be at least 10 characters long",
                          },
                        })}
                      />
                      {errors.description && (
                        <span className="error">
                          {errors.description.message}
                        </span>
                      )}
                    </Form.Group>
                  </Col>
                  {responsibilityFields.map((item, index) => (
                    <>
                      <Col md={12} key={index}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Responsibilities
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            className="input-comn-cls"
                            placeholder={"Enter Responsibilities"}
                            style={{ height: "189px", resize: "none" }}
                            {...register(
                              `responsibilities.${index}.responsibility`,
                              {
                                required: "This field is required",
                                validate: {
                                  noLeadingOrTrailingSpaces: value => {
                                    return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                                  },
                                },
                                maxLength: {
                                  value: 500,
                                  message: "Value cannot exceed 500 characters",
                                },
                                minLength: {
                                  value: 10,
                                  message:
                                    "Value must be at least 10 characters long",
                                },
                              }
                            )}
                          />
                          {errors.responsibilities?.[index]?.responsibility && (
                            <span className="error">
                              {
                                errors.responsibilities?.[index]?.responsibility
                                  .message
                              }
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {responsibilityFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            type="button"
                            className="comm_inner_form_btn"
                            onClick={() => removeResponsibility(index)}>
                            Remove Responsibility
                          </Button>
                        </Col>
                      )}
                    </>
                  ))}
                  <Col md={12}>
                    <Button
                      type="button"
                      className="comm_inner_form_btn"
                      onClick={() =>
                        apendResponsibility({ responsibility: "" })
                      }>
                      <FaPlus color="#1B6392" fontSize="18px" />
                      Add Responsibilities
                    </Button>
                  </Col>
                </Row>
                <Row className="profile_setup_form_row">
                  {benifitFields.map((item, index) => (
                    <>
                      <Col md={12} key={index}>
                        <Form.Group className="cst_input_formGroup">
                          <Form.Label className="label-clas-comon">
                            Benefits
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            className="input-comn-cls"
                            placeholder={"Enter Benefits"}
                            style={{ height: "189px", resize: "none" }}
                            {...register(`benefits.${index}.benefit`, {
                              required: "This field is required",
                              // pattern: {
                              //   value: /^[^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+(?:[\s][^!@#$%^&*()_+={}\[\]:;"'<>?\/\\|`~]+)*$/,
                              //   message: "Special characters are not allowed and spaces are not allowed at the start or end",
                              // },
                              validate: {
                                noLeadingOrTrailingSpaces: value => {
                                  return !/^\s|\s$/.test(value) || "Please remove any spaces at the beginning or end of your sentence.";
                                },
                              },
                              maxLength: {
                                value: 500,
                                message: "Value cannot exceed 500 characters",
                              },
                              minLength: {
                                value: 10,
                                message:
                                  "Value must be at least 10 characters long",
                              },
                            })}
                          />
                          {errors.benefits?.[index]?.benefit && (
                            <span className="error">
                              {errors.benefits?.[index]?.benefit.message}
                            </span>
                          )}
                        </Form.Group>
                      </Col>
                      {benifitFields.length > 1 && (
                        <Col md={12}>
                          <Button
                            type="button"
                            className="comm_inner_form_btn"
                            onClick={() => removebenifit(index)}>
                            Remove Benefit
                          </Button>
                        </Col>
                      )}
                    </>
                  ))}
                  <Col md={12}>
                    <Button
                      type="button"
                      className="comm_inner_form_btn"
                      onClick={() => apendbenifit({ benefit: "" })}>
                      <FaPlus color="#1B6392" fontSize="18px" />
                      Add Benefit
                    </Button>
                  </Col>
                </Row>
              </div>
            </div>
            <div className="upper-cancel-save d-flex">
              <Button
                className="main_btn profile_setup_bottom_btn"
                type="submit">
                Create Job
              </Button>
              <Button
                className="main_btn profile_setup_bottom_btn outline-btn"
                onClick={() => navigate("/employer/job-manangement")}>
                Cancel
              </Button>
            </div>
          </Form>
        </Container>
      </div>
      <Footer />
    </>
  );
}

export default CreateJob;
