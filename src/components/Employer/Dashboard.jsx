import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Header from "./Header_Emp";
import bag from "../../Assets/Images/Work.png";
import application from "../../Assets/Images/Group.png";
import eyee from "../../Assets/Images/Vector.png";
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { BASE_URL, GET_RECRUIMENT_DETAILS } from "../../API";
import axios from "axios";
import { toast } from "react-toastify";



function Dashboard() {
    let token = localStorage.getItem('token')
    const [details, setDetails] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const options = {

        chart: {
            type: 'areaspline'
        },
        title: {
            text: '',
            style: {
                //   fontSize: '20px'
            }
        },
        xAxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            labels: {
                style: {
                    fontSize: '14px', // Increased font size for x-axis labels (month names)
                    fontWeight: '500',
                    color: '#949494'
                }
            }

        },
        yAxis: {
            labels: {
                style: {
                    fontSize: '13px', // Increased font size for y-axis labels (0, 50, 100, 150, etc.)
                    fontWeight: '500',
                    color: '#949494'
                }
            }
        },
        plotOptions: {
            areaspline: {
                color: '#1B6392',
                fillColor: {
                    linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
                    stops: [
                        [0, '#1B6392'],
                        [1, '#1B639200']
                    ]
                },
                threshold: null,
                marker: {
                    lineWidth: 1,
                    lineColor: null,
                    fillColor: 'white'
                }
            }
        },
        series: [{
            data: Array.from({ length: 12 }, (_, i) => details?.jobPostingsCount?.[i + 1] || 0),
            dataLabels: {
                enabled: false,
                style: {
                    fontSize: '11px', // Increased font size for data labels (numbers)
                    fontWeight: '400',
                    color: '#333333'
                }
            }
        }],

        tooltip: {
            style: {
                fontSize: '13px', // Increased font size for tooltip text
                fontWeight: '500',
                color: '#333333'
            }
        }

    };
    const options1 = {

        chart: {
            type: 'column'
        },
        title: {
            text: '',
            style: {
                //   fontSize: '20px'
            }
        },
        xAxis: {
            categories: ['Applied', 'In review', 'rejected'],
            labels: {
                style: {
                    fontSize: '13px', // Adjust the font size for the x-axis labels
                    fontWeight: '500',
                    color: '#949494'
                }
            }

        },
         yAxis: {
            labels: {
                style: {
                    fontSize: '13px', // Increased font size for y-axis labels (0, 50, 100, 150, etc.)
                    fontWeight: '500',
                    color: '#949494'
                }
            }
        },
        plotOptions: {
            series: {
                borderWidth: 0,

                dataLabels: {
                    enabled: true,
                    format: '{point.y:.1f}', // Format of the data labels
                    style: {
                        fontSize: '13px', // Adjust the font size for data labels
                        fontWeight: '500', // Optional: Make the font bold
                        color: '#000000' // Optional: Change the font color
                    }
                }
            }
        },
        series: [{
            data: [details?.jobApplicant?.numberApplicantsApplied || 0, details?.jobApplicant?.numberApplicantsInReview || 0, details?.jobApplicant?.numberApplicantsRejected || 0]
        }],
        tooltip: {
            style: {
                fontSize: '13px', // Increased font size for tooltip text
                fontWeight: '500',
                color: '#333333'
            }
        }
    };

    const getRecurimentDetails = async () => {
        try {
          const headers = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          };
          const response = await axios.get(BASE_URL + GET_RECRUIMENT_DETAILS + `?month=${selectedMonth}&year=${selectedYear}`, {
            headers,
          });
          if (response.data.code === 200 && response.data.status === true) {
            setDetails(response.data.data)
          } else if (response.data.code === 403 && response.data.status === false) {
            toast.error(response.data.error);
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

      useEffect(() => {
        getRecurimentDetails();
      }, [selectedMonth, selectedYear])

    return (
        <>
            <Header />
            <div className="container mt-5 mb-5">
                <div className="comm_form_border_box padd-custm-main notify_head_tabs_cst">
                    <div className="d-flex notifiction_top_head">
                        <h4 className="comm_sub_heading mb-0">Recruitment Tools</h4>
                        <div className="inner-select-amin d-flex fixed_month_width">
                            <Form.Select
                                className="select-comn-connec"
                                aria-label="Default select example"
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            >
                                <option value="">Month</option>
                                <option value="1">January</option>
                                <option value="2">February</option>
                                <option value="3">March</option>
                                <option value="4">April</option>
                                <option value="5">May</option>
                                <option value="6">June</option>
                                <option value="7">July</option>
                                <option value="8">August</option>
                                <option value="9">September</option>
                                <option value="10">October</option>
                                <option value="11">November</option>
                                <option value="12">December</option>
                            </Form.Select>
                            <Form.Select
                                className="select-comn-connec"
                                aria-label="Default select example"
                                onChange={(e) => setSelectedYear(e.target.value)}
                            >
                                <option value="">Year</option>
                                <option value="2024">2024</option>
                                <option value="2025">2025</option>
                                <option value="2026">2026</option>
                                <option value="2027">2027</option>
                                <option value="2028">2028</option>
                                <option value="2029">2029</option>
                                <option value="2030">2030</option>
                                <option value="2031">2031</option>
                                <option value="2032">2032</option>
                                <option value="2033">2033</option>
                                <option value="2034">2034</option>
                                <option value="2035">2035</option>
                            </Form.Select>
                        </div>
                    </div>
                </div>
                <div className="comn-dash-cards mt-4">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="inner-card-dash">
                                <div className="card-img-dash">
                                    <img src={bag} alt="" />
                                </div>
                                <div className="number-img">
                                    <h2>{details?.jobPostingCount || 0}</h2>
                                    <p>Number Of Jobs Posting</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="inner-card-dash">
                                <div className="card-img-dash">
                                    <img src={application} alt="" />
                                </div>
                                <div className="number-img">
                                    <h2>{details?.jobApplicant?.numberApplicantsApplied || 0}</h2>
                                    <p>No. of Application Received</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="inner-card-dash">
                                <div className="card-img-dash">
                                    <img src={eyee} alt="" />
                                </div>
                                <div className="number-img">
                                    <h2>{details?.employerJobViewCount || 0}</h2>
                                    <p>no. of profile views</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="charts-dashboard mt-4">
                    <div className="row">
                        <div className="col-md-7">
                            <div className="inner-chart-back">
                                <h3>Analytics of Job Posting</h3>
                                <div className="chart__container">
                                    <HighchartsReact
                                        highcharts={Highcharts}
                                        options={options}
                                    />
                                </div>

                            </div>

                        </div>
                        <div className="col-md-5">
                            <div className="inner-chart-back">
                                <h3>Applicant metrics</h3>
                                <div className="chart__container">
                                    <HighchartsReact
                                        highcharts={Highcharts}
                                        options={options1}
                                    />
                                </div>

                            </div>

                        </div>
                    </div>
                </div>


            </div>
        </>
    )
}

export default Dashboard