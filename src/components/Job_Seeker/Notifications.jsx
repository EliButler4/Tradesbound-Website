import React, { useEffect, useState } from "react";
import card_img from "../../Assets/Images/image_cs.png";
import message_img from "../../Assets/Images/Frame (9).svg";
import tag_img from "../../Assets/Images/Vector (4).svg"
import job_img from "../../Assets/Images/bag.png"
import Loader from "../Loader";
import axios from "axios";
import { BASE_URL, DELETE_NOTIFICATION, GET_NOTIFICATIONS } from "../../API";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Header_JS from "./Header_JS";
import { RxCross2 } from "react-icons/rx";
import { Modal } from 'react-bootstrap';
import Button from "react-bootstrap/Button";

function Notifications() {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState([]);
    let token = localStorage.getItem("token");
    const navigate = useNavigate();
    const [show3, setShow3] = useState(false);
    const [currentNotificationSelect, setCurrentNotificationSelect] = useState(null);

    const handleClose3 = () => {
        setShow3(false);
      };
    const fetchNotifications = async () => {
        setIsLoading(true);
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };

            const response = await axios.get(
                BASE_URL + GET_NOTIFICATIONS,
                { headers }
            );
            if (response.data.code === 200 && response.data.status === true) {
                const baseResponse = response?.data?.data;
                setData(baseResponse);
                setIsLoading(false);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description || "An error occurred";
                toast.error(errorMessage);
                setIsLoading(false);
            } else {
                toast.error("An error occurred");
            }
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const navigationHandler = (notification) => {
        try {
            if (notification?.type === 'connection') {
                let type = notification?.sender_details?.type;
                navigate('/view-profile', { state: { user_id: notification?.sender_id, type: type === 1 ? 'job_seeker' : 'employer'} });
            }
            else if (notification?.type === 'text') {
                navigate('/jobseeker/chats');
            }
            else if (notification?.type === 'job') {
                navigate('/jobseeker/my-job-applied');
            }
            else if (notification?.type === 'post') {
                navigate(`/post-detail?post_id=${notification?.reference_id}`);
            }
        } catch (error) {

        }
    }

    const deleteNotificationHandler = async (notification_id) => {
        const formData = new FormData();
        formData.append("notification_id", notification_id);
    
        setIsLoading(true);
        try {
          const headers = {
            Authorization: `Bearer ${token}`,
          };
    
          const response = await axios.post(
            BASE_URL + DELETE_NOTIFICATION, formData, { headers }
          );
    
          if (response.data.code === 200 && response.data.status === true) {
              handleClose3();
            setIsLoading(false);
            toast.success(response.data.message);
            fetchNotifications();
          }
        } catch (error) {
          setIsLoading(false);
          if (error.response && error.response.data) {
            const errorMessage = error.response.data.error_description || "An error occurred";
            toast.error(errorMessage);
          } else {
            toast.error("An error occurred");
          }
        }
      };



    return (
        <>
            <Loader isLoading={isLoading} />
            <Header_JS />
            <div className="container mt-5">
                <div className="comm_form_border_box padd-custm-main notify_head_tabs_cst">
                    <div className="d-flex notifiction_top_head">
                        <h4 className="comm_sub_heading mb-0">notifications</h4>
                       
                    </div>
                </div>

                <div className="comm_form_border_box  mt-4">
                    <ul className="notifications_ul">

                        {
                            data?.length > 0 ?
                            (
                            data.map((notification, index) => {
                                return (
                                    <li className="notifications_li" key={notification?.id}>
                                        <div class="d-flex notify_inner_row">
                                            <div class="d-flex content">
                                                <figure className="notify_img">
                                                <img src={notification?.type == "text" ? message_img : notification?.type == "post" ? tag_img :  notification?.type == "connection" ? job_img : card_img} alt="" />
                                                </figure>
                                                <p className="discrp" onClick={() => navigationHandler(notification)} style={{ cursor: 'pointer' }}>
                                                    {notification?.content}
                                                </p>
                                            </div>
                                            <div class="time_box">
                                                <p className="time">
                                                    {notification?.created_at}
                                                </p>
                                                <div
                                                    className="like-main delete-main delete_notification d-flex"
                                                    style={{ cursor: 'pointer' }}
                                                    onClick={() => {
                                                      setShow3(true);
                                                      setCurrentNotificationSelect(notification?.id)
                                                    }} >
                                                    <i class="fa-solid fa-trash"></i>
                                                    <p>Delete</p>
                                            </div>
                                            </div>
                                        </div>
                                    </li>
                                )
                            })
                        ) :
                        <p className="chat-amin-all">No Notification</p>
                        }
       
                    </ul>
                </div>
            </div>

            <Modal show={show3} onHide={handleClose3} centered className='comm_modal delete_modal'>
              <Modal.Body>
                <div className="inner_content">

                  <div className="modal_top_icon">
                    <RxCross2 color="red" style={{ cursor: 'pointer' }} />
                  </div>

                  <h5 className="heading">Delete Notification</h5>
                  <p className="discrp">Do you really want to delete this notification?</p>


                  <div className="d-flex modal_two_btn">
                    <div className='d-flex align-items-center justify-content-center'>
                      <Button
                        className="main_btn"
                        onClick={() => {
                          setShow3(false);
                        }}
                      >
                        No</Button>
                    </div>
                    <div className='d-flex align-items-center justify-content-center '>
                      <Button
                        className="main_btn seconday_btn btn-primary"
                        onClick={() => deleteNotificationHandler(currentNotificationSelect)}
                      >
                        Yes</Button>
                    </div>
                  </div>



                </div>
              </Modal.Body>
            </Modal>
        </>
    );
}

export default Notifications;
