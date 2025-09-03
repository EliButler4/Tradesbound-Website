import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Header_Emp from "./Header_Emp";
import postimg from "../../Assets/Images/Placeholder image.png";
import { FaPlus } from "react-icons/fa6";
import { IoSearchSharp } from "react-icons/io5";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { CiImageOn } from "react-icons/ci";
import { RiAttachment2 } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { BASE_URL, DELETE_GROUP_MESSAGE, DELETE_MESSAGE, GET_CHAT_MESSAGES, GET_CHAT_USERS, GET_GROUP_CHAT_MESSAGES, SEND_MESSAGE, SEND_MESSAGE_GROUP, USER_ONLINE_STATUS } from "../../API";
import { toast } from "react-toastify";
import axios from "axios";
import { useRef } from 'react';
import { useSelector } from 'react-redux';
import Pusher from 'pusher-js'
import { RxCross2 } from "react-icons/rx";
import { FaImage } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";
import { FaFileDownload } from "react-icons/fa";
import { Button, Modal } from "react-bootstrap";
import { TiDelete } from "react-icons/ti";
import dummyImage from "../../Assets/Images/Vector (4).svg"


let pusher;
function Chat_Emp() {
    const key = process.env.REACT_APP_PUSHER_KEY;
    const cluster = process.env.REACT_APP_PUSHER_CLUSTER;

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [usersList, setUsersList] = useState([]);
    const [groupList, setGroupList] = useState([]);
    const [currentUserName, setCurrentUserName] = useState('');
    const [currentUserImage, setCurrentUserImage] = useState('');
    const [currentUserProfession, setCurrentUserProfession] = useState('');
    const [currentUserMessages, setCurrentUserMessages] = useState([]);
    const [currentReceiverId, setCurrentReceiverId] = useState(null);
    const [loginId, setLoginId] = useState(null);
    const [searchUser, setSearchUser] = useState('');
    const [userSelect, setUserSelect] = useState(false);
    const [groupSelect, setGroupSelect] = useState(false);
    const { loginData } = useSelector((state) => state.data);
    const [currentChatName, setCurrentChatName] = useState(null);
    const [currentGroupId, setCurrentGroupId] = useState(null);
    const [image, setImage] = useState('');
    const [imgSet, setImgSet] = useState('');
    const [pdfSet, setPdfSet] = useState('');
    const { employerDetails } = useSelector((state) => state.employerData);
    let token = localStorage.getItem("token");
    const [message, setMessage] = useState('');
    const chatContainerRef = useRef(null);

    const [show3, setShow3] = useState(false);
    const [currentMessageSelect, setCurrentMessageSelect] = useState(null);
    const [currentMessageForGroup, setCurrentMessageForGroup] = useState(null);

    const handleClose3 = () => {
        setShow3(false);
    };

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [currentUserMessages]);

    const filteredUsers = usersList?.filter(user =>
        user?.jobSeekerDetails?.name.toLowerCase().includes(searchUser.toLowerCase()) ?? user?.employerDetails?.company_name.toLowerCase().includes(searchUser.toLowerCase())
    );

    const filteredGroups = groupList.filter(group =>
        group?.group?.name.toLowerCase().includes(searchUser.toLowerCase())
    );


    const getChatUsers = async () => {
        setIsLoading(true);

        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };

            const response = await axios.get(
                BASE_URL + GET_CHAT_USERS,
                { headers }
            );
            if (response.data.code === 200 && response.data.status === true) {
                const chatUsersResponse = response?.data?.data?.users;
                const chatGroupResponse = response?.data?.data?.groups;
                setUsersList(chatUsersResponse);
                setGroupList(chatGroupResponse);
                setIsLoading(false);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description;
                toast.error(errorMessage);
                setIsLoading(false);
            }
        }
        setIsLoading(false);

    }

    const setStatus = async () => {
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };

            const response = await axios.get(
                BASE_URL + USER_ONLINE_STATUS,
                { headers }
            );
            if (response.data.code === 200 && response.data.status === true) {
                getChatUsers();
                setIsLoading(false);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description;
                toast.error(errorMessage);
                setIsLoading(false);
            }
        }
        setIsLoading(false);

    }

    if (!pusher) {
        pusher = new Pusher(key, {
            cluster: cluster,
            encrypted: true,
            debug: true,
            forceTLS: true,
        });
    }

    useEffect(() => {
        setLoginId(loginData.id);
        setStatus();

        const channel = pusher.subscribe(`last-chat-${loginData.id}`);

        channel.bind('App\\Events\\GetLastMessage', (data) => {
            if (data) {
                setStatus();
            }
        });

        const groupChannels = [];
        employerDetails?.group_details?.forEach((group) => {
            const channel2 = pusher.subscribe(`group-last-message-${group.group_id}`);
            channel2.bind('App\\Events\\GetLastMessageGroup', (data) => {
                if (data) {
                    setStatus();
                }
            });

            groupChannels.push(channel2);
        });

        return () => {
            if (channel) {
                channel.unbind('App\\Events\\GetLastMessage');
                pusher.unsubscribe(`chat-${chatId}`);
            }
            groupChannels.forEach((channel2) => {
                if (channel2) {
                    channel2.unbind('App\\Events\\GetLastMessageGroup');
                    pusher.unsubscribe(channel2.name);
                }
            });
        };
    }, [loginData, employerDetails])


    const [sendBtnClick, setSendBtnClick] = useState(false);
    let chatId;
    let channel1;
    let channel2;
    let channel3;
    let userId = loginId;

    useEffect(() => {

        if (currentChatName == 'user') {
            console.log("111")
            chatId = `${Math.min(loginData.id, currentReceiverId)}-${Math.max(loginData.id, currentReceiverId)}`;

            channel1 = pusher.subscribe(`chat-${chatId}`);

            channel1.bind('App\\Events\\NewMessage', (data) => {
                console.log("data:: ", data);
                setCurrentUserMessages((prevMessages) => [...prevMessages, data]);
            });

            channel3 = pusher.subscribe(`delete-user-chat-${chatId}`);
            console.log("channel3: ", channel3)
            channel3.bind('App\\Events\\MessageDeleted', (data) => {
                console.log("MessageDeleted data: ", data)
                setCurrentUserMessages((prevMessages) => [...prevMessages, data]);
            });

        }
        else if (currentChatName == 'group') {
            channel2 = pusher.subscribe(`group-chat-${currentReceiverId}`);
            channel2.bind('App\\Events\\NewMessage', (data) => {
                setCurrentUserMessages((prevMessages) => [...prevMessages, data]);
            });
        }

        return () => {
            if (currentChatName === 'user') {
                if (channel1) {
                    channel1.unbind('App\\Events\\NewMessage');
                    pusher.unsubscribe(`chat-${chatId}`);
                }
                else if (channel3) {
                    channel3.unbind('App\\Events\\MessageDeleted');
                    pusher.unsubscribe(`delete-user-chat-${chatId}`);
                }

            } else if (currentChatName === 'group') {
                if (channel2) {
                    channel2.unbind('App\\Events\\NewMessage');
                    pusher.unsubscribe(`group-chat-${currentReceiverId}`);
                }
            }
        };

    }, [currentReceiverId, , currentChatName, currentUserMessages, chatId])

    const [employerExist, setEmployerExist] = useState(false);

    const chatOpenHandler = async (user, name) => {
        setSendBtnClick(false);
        setEmployerExist(user?.employerDetails !== null ? true : false);
        setIsLoading(true);
        setCurrentChatName(name);
        setCurrentUserName(user?.jobSeekerDetails?.name ?? user?.employerDetails?.company_name ?? user?.group?.name);
        setCurrentUserImage(user?.jobSeekerDetails?.image ?? user?.employerDetails?.image);
        setCurrentUserProfession(user?.jobSeekerDetails?.professional_summary ?? user?.employerDetails?.company_mission ?? user?.group?.description);
        setCurrentReceiverId(user?.jobSeekerDetails?.user_id ?? user?.employerDetails?.user_id ?? user?.group?.id);

        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };

            let response;
            if (name == 'user') {
                response = await axios.get(
                    `${BASE_URL}${GET_CHAT_MESSAGES}?receiver_id=${user?.jobSeekerDetails?.user_id ?? user?.employerDetails?.user_id}`,
                    { headers }
                );
            }
            else if (name == 'group') {
                response = await axios.get(
                    `${BASE_URL}${GET_GROUP_CHAT_MESSAGES}?group_id=${user?.group?.id}`,
                    { headers }
                );
            }

            if (response.data.code === 200 && response.data.status === true) {
                const baseResponse = response?.data?.data;
                setCurrentUserMessages(baseResponse);
                setMessage('');
                setImgSet('');
                setImage('');
                setPdfSet('');
                if (name == 'user') {
                    setUserSelect(true);
                    setGroupSelect(false);
                }
                else if (name == 'group') {
                    setUserSelect(false);
                    setGroupSelect(true);
                }

                setIsLoading(false);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description;
                toast.error(errorMessage);
                setIsLoading(false);
            }
        }
        setIsLoading(false);
    }

    const sendMsgHandler = async () => {
        try {
            setSendBtnClick(true);
            if (!imgSet && !pdfSet && message.trim() === '') {
                return
            }

            const formData = new FormData();
            formData.append('receiver_id', currentReceiverId);
            formData.append('sender_id', loginData?.id);
            formData.append('content_type', (image && message) ? 'image-text' : image ? 'image' : pdfSet ? 'chat-pdf' : 'text');

            if (imgSet && message) {
                formData.append('content', imgSet);
                formData.append('content_meta', message);
            } else if (imgSet) {
                formData.append('content', imgSet);
            } else if (pdfSet) {
                formData.append('content', pdfSet);
            } else {
                formData.append('content', message);
            }

            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            };

            const response = await axios.post(
                BASE_URL + SEND_MESSAGE, formData,
                { headers }
            );
            if (response.data.code === 200 && response.data.status === true) {
                getChatUsers();
                setMessage('');
                setImgSet('');
                setImage('');
                setPdfSet('');
                setStatus();
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description;
                toast.error(errorMessage);
            }
        }
    }

    const sendGroupMsgHandler = async () => {
        try {
            if (!imgSet && !pdfSet && message.trim() === '') {
                return;
            }
            const formData = new FormData();

            formData.append('group_id', currentGroupId);
            formData.append('sender_id', loginData?.id);
            formData.append('content_type', (image && message) ? 'image-text' : image ? 'image' : pdfSet ? 'chat-pdf' : 'text');

            if (imgSet && message) {
                formData.append('content', imgSet);
                formData.append('content_meta', message);
            } else if (imgSet) {
                formData.append('content', imgSet);
            } else if (pdfSet) {
                formData.append('content', pdfSet);
            } else {
                formData.append('content', message);
            }

            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            };

            const response = await axios.post(
                BASE_URL + SEND_MESSAGE_GROUP, formData,
                { headers }
            );
            if (response.data.code === 200 && response.data.status === true) {
                getChatUsers();
                setMessage('');
                setImgSet('');
                setImage('');
                setPdfSet('');
                setStatus();
            }
        } catch (error) {
            if (error.response && error.response.data) {
                const errorMessage =
                    error.response.data.error_description;
                toast.error(errorMessage);
            }
        }
    }


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImgSet(file);
        setPdfSet('');
        if (file) {
            setImage(URL.createObjectURL(file));
        }
        e.target.value = null
    }

    const handlePdfChange = (e) => {
        const file = e.target.files[0];
        setPdfSet(file);
        setImgSet('');
        setImage('');
        e.target.value = null
    }

    const deleteMessageHandler = async (message_id) => {
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append("id", message_id);
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const endPoint = currentMessageForGroup ? DELETE_GROUP_MESSAGE : DELETE_MESSAGE
            const response = await axios.post(
                BASE_URL + endPoint,
                formData,
                { headers }
            );
            if (response.data) {
                handleClose3();
                setIsLoading(false);
                setCurrentUserMessages((prevMessages) =>
                    prevMessages.map((msg) =>
                        msg.id === message_id ? { ...msg, is_deleted: 1 } : msg
                    )
                );
                getChatUsers();
            }
        } catch (error) {
            setIsLoading(false);
            if (error.response && error.response.data) {
                const errorMessage = error.response.data.error_description;
                toast.error(errorMessage);
            }
        }
    };

    return (
        <>
            <Header_Emp />
            <div className="container mt-5">
                <div className="row">
                    <div className="col-md-4">
                        <div className="inner-left-chat-img">
                            <div className="inner-head-plus justify-content-between  d-flex">
                                <h6>all Messages</h6>
                                <FaPlus onClick={() => navigate('/create-group', { state: { data: 'employer' } })} />
                            </div>
                            <div className="search-people">
                                <Form>
                                    <Form.Group className="form-g" controlId="formGroupEmail">
                                        <IoSearchSharp />
                                        <Form.Control type="text"
                                            placeholder="Enter name"
                                            onChange={(e) => setSearchUser(e.target.value)}
                                            value={searchUser}
                                        />
                                    </Form.Group>

                                </Form>

                            </div>
                            <div className="sidebar_chat_wrapper">

                                {
                                    filteredUsers.length > 0 &&
                                    filteredUsers.map((user, index) => {
                                        return (
                                            user?.jobSeekerDetails !== null ?
                                                <div className="chat-people" onClick={() => {
                                                    chatOpenHandler(user, 'user');
                                                }}>

                                                    <div className={currentReceiverId === user?.jobSeekerDetails?.user_id ? "first-caht d-flex show-chat" : "first-caht d-flex"} key={index}>
                                                        <div className="inner-name-img d-flex">
                                                            <div className={`start-div ${user?.status == 'online' ? null : 'inactive'}`}>
                                                                <div className="figure">
                                                                    <img src={user?.jobSeekerDetails?.image !== null ? user?.jobSeekerDetails?.image : dummyImage} alt="" />
                                                                </div>
                                                            </div>
                                                            <div className="name-chat-highlite">
                                                                <h4>{user?.jobSeekerDetails?.name}</h4>
                                                                {
                                                                    user?.last_message?.is_deleted == 1 ?
                                                                        <p className="chat_text first_user_txt" key={index}><TiDelete size={20} /> This message is no longer available.</p>
                                                                        :
                                                                        user?.last_message?.is_read == 1 ?
                                                                            <p>
                                                                                {user?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                    user?.last_message?.content_type == 'chat-pdf' ?
                                                                                        <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                        :
                                                                                        user?.last_message?.last_message}
                                                                            </p> :
                                                                            <p>
                                                                                <b className="bold_cstm_chat">
                                                                                    {user?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                        user?.last_message?.content_type == 'chat-pdf' ?
                                                                                            <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                            :
                                                                                            user?.last_message?.last_message}
                                                                                </b>
                                                                            </p>
                                                                }
                                                            </div>
                                                        </div>
                                                        <div className="day-tme">
                                                            <p>{user?.last_message?.created_at}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                :
                                                <div className="chat-people" onClick={() => {
                                                    chatOpenHandler(user, 'user');
                                                }}>

                                                    <div className={currentReceiverId === user?.employerDetails?.user_id ? "first-caht d-flex show-chat" : "first-caht d-flex"}>
                                                        <div className="inner-name-img d-flex">
                                                            <div className={`start-div ${user?.status == 'online' ? null : 'inactive'}`}>
                                                                <div className="figure">
                                                                    <img src={user?.employerDetails?.image !== null ? user?.employerDetails?.image : dummyImage} alt="" />
                                                                </div>
                                                            </div>
                                                            <div className="name-chat-highlite">
                                                                <h4>{user?.employerDetails?.company_name}</h4>
                                                                {
                                                                    user?.last_message?.is_deleted == 1 ?
                                                                        <p className="chat_text first_user_txt" key={index}><TiDelete size={20} /> This message is no longer available.</p>
                                                                        :
                                                                        user?.last_message?.is_read == 1 ?
                                                                            <p>
                                                                                {user?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                    user?.last_message?.content_type == 'chat-pdf' ?
                                                                                        <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                        :
                                                                                        user?.last_message?.last_message}
                                                                            </p> :
                                                                            <p>
                                                                                <b className="bold_cstm_chat">
                                                                                    {user?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                        user?.last_message?.content_type == 'chat-pdf' ?
                                                                                            <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                            :
                                                                                            user?.last_message?.last_message}
                                                                                </b>
                                                                            </p>
                                                                }
                                                            </div>
                                                        </div>
                                                        <div className="day-tme">
                                                            <p>{user?.last_message?.created_at}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                        )
                                    })
                                }

                                {
                                    filteredGroups.length > 0 &&
                                    filteredGroups.map((group, index) => {
                                        return (
                                            <div className="chat-people" onClick={() => {
                                                chatOpenHandler(group, 'group');
                                                setCurrentGroupId(group?.group?.id)
                                            }} key={index}>

                                                <div className={currentReceiverId === group?.group_id ? "first-caht d-flex show-chat" : "first-caht d-flex"}>
                                                    <div className="inner-name-img d-flex">
                                                        <div className="">
                                                            <div className="figure">
                                                                <img src={dummyImage} alt="" />
                                                            </div>
                                                        </div>
                                                        <div className="name-chat-highlite">
                                                            <h4>{group?.group?.name}</h4>

                                                            {
                                                                group?.last_message?.is_deleted == 1 ?
                                                                    <p className="chat_text first_user_txt" key={index}><TiDelete size={20} /> This message is no longer available.</p>
                                                                    :
                                                                    group?.last_message?.is_read == 1 ?
                                                                        <p>
                                                                            {group?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                group?.last_message?.content_type == 'chat-pdf' ?
                                                                                    <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                    :
                                                                                    group?.last_message?.last_message}
                                                                        </p> :
                                                                        <p>
                                                                            <b className="bold_cstm_chat">
                                                                                {group?.last_message?.content_type == 'image' ? <> <FaImage color="#1B6392" /> <span>Image</span> </> :
                                                                                    group?.last_message?.content_type == 'chat-pdf' ?
                                                                                        <> <FaFilePdf color="#1B6392" /> <span>Pdf</span> </>
                                                                                        :
                                                                                        group?.last_message?.last_message}
                                                                            </b>
                                                                        </p>
                                                            }
                                                        </div>
                                                    </div>
                                                    <div className="day-tme">
                                                        <p>{group?.last_message?.created_at}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )

                                    })
                                }

                                {
                                    (searchUser.trim() !== '') ? (!filteredUsers.length && filteredGroups.length) ?
                                        <p className="chat-amin-all">No User</p> : (filteredUsers.length && !filteredGroups.length) ?
                                            <p className="chat-amin-all">No Group</p> : (!filteredUsers.length && !filteredGroups.length) ?
                                                <p className="chat-amin-all">No User or Group</p>
                                                : ''
                                        : ''
                                }


                            </div>

                        </div>
                    </div>
                    <div className="col-md-8">
                        {
                            loginId !== null && (userSelect === true || groupSelect === true) ?
                                <div className="inner-right-chat-img">
                                    <div className="head-profile-chat">
                                        <div className="profile-caht d-flex ">
                                            <div className="inner-name-img d-flex" onClick={() => currentChatName == 'group' ? navigate('/employer/myconnection-emp', { state: { activeTab: 'groups' } }) : navigate('/view-profileemp', { state: { user_id: currentReceiverId, type: employerExist ? 'employer' : 'job_seeker' } })}>

                                                <div className="profile-chat-img">
                                                    <img src={currentUserImage ? currentUserImage : dummyImage} alt="" />
                                                </div>

                                                <div className="name-chat-highlite">
                                                    <h4>{currentUserName ?? ''}</h4>
                                                    <p>{currentUserProfession ?? ''}</p>
                                                </div>
                                            </div>
                                            <div className="dots-three">
                                                <PiDotsThreeOutlineFill />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="chat-main">
                                        <div className="all-caht-main" ref={chatContainerRef} style={{ Height: '400px', overflowY: 'scroll' }}>
                                            {/* <div className="day-chat">
                                                        <p>Today</p>
                                                    </div> */}
                                            {
                                                currentUserMessages.length > 0 ?
                                                    currentUserMessages.map((message, index) => {
                                                        return (
                                                            loginId === message?.sender_id ?
                                                                <div className="d-flex flex-column chat_box">
                                                                    <div className="chat_inn_box second_user_txt-flex">
                                                                        <div className="img-chat-date d-flex">
                                                                            {
                                                                                message?.is_deleted == 0 &&
                                                                                <div
                                                                                    className="like-main chat_delete_icon delete_notification d-flex"
                                                                                    style={{ cursor: 'pointer' }}
                                                                                    onClick={() => {
                                                                                        setShow3(true);
                                                                                        setCurrentMessageSelect(message?.id)
                                                                                        setCurrentMessageForGroup(message?.group_id ? true : false)
                                                                                    }} >
                                                                                    <i class="fa-solid fa-trash"></i>
                                                                                </div>
                                                                            }
                                                                            <div className="profile-chat-img">
                                                                                <img src={loginData?.image || dummyImage} alt="" />
                                                                            </div>
                                                                            <div className="chat-date">
                                                                                <p className="chat_text second_user_txt">
                                                                                    {
                                                                                        message?.is_deleted == 1 ?
                                                                                            <p className="chat_text first_user_txt" key={index}><TiDelete size={20} /> This message is no longer available.</p>
                                                                                            :
                                                                                            (
                                                                                                message?.content_type == 'text' ?
                                                                                                    message?.content.split('\n').map((line, index) => (
                                                                                                        <p className="chat_text first_user_txt" key={index}>
                                                                                                            {line.trim() === '' ? '\u00A0' : line}
                                                                                                            {'\n'}
                                                                                                        </p>
                                                                                                    ))
                                                                                                    :
                                                                                                    message?.content_type == 'chat-pdf' ?
                                                                                                        <a href={message?.content} download={`${message?.content.split("/").pop().replace('.pdf', '')}.pdf`} target="_blank">
                                                                                                            <div className="pdf_content_cstm">
                                                                                                                <FaFileDownload size={20} color="#1B6392" /> {' '}
                                                                                                                {`${message?.content.split("/").pop()}`}
                                                                                                            </div>
                                                                                                        </a>

                                                                                                        :
                                                                                                        message?.content_type === "image-text" ? (
                                                                                                            <>
                                                                                                                <a href={message?.content?.split('6vs!==c')[0]} target="_blank" rel="noopener noreferrer">
                                                                                                                    <img src={message?.content?.split('6vs!==c')[0]} width={200} alt="Attached content" />
                                                                                                                </a>
                                                                                                                {message?.content?.split('6vs!==c')[1]?.split('\n').map((line, index) => (
                                                                                                                    <p className="chat_text first_user_txt" key={index}>
                                                                                                                        {line.trim() === '' ? '\u00A0' : line}
                                                                                                                    </p>
                                                                                                                ))}
                                                                                                            </>
                                                                                                        ) : (
                                                                                                            <a href={message?.content} target="_blank" rel="noopener noreferrer">
                                                                                                                <img src={message?.content} width={200} alt="Attached content" />
                                                                                                            </a>
                                                                                                        )
                                                                                            )

                                                                                    }

                                                                                </p>
                                                                                <span className="cs_chat_time second">{message?.created_at}</span>
                                                                            </div>

                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                :

                                                                <div className="d-flex flex-column chat_box">
                                                                    <div className="chat_inn_box">
                                                                        <b>{message?.user?.username || message?.name || ''}</b>
                                                                        <div className="img-chat-date d-flex">
                                                                            <div className="profile-chat-img">
                                                                                <img src={currentUserImage ? currentUserImage : message?.image ? message?.image : dummyImage} alt="" />
                                                                            </div>
                                                                            <div className="chat-date">
                                                                                {
                                                                                    message?.is_deleted == 1 ?
                                                                                        <p className="chat_text first_user_txt" key={index}><TiDelete size={20} /> This message is no longer available.</p>
                                                                                        :
                                                                                        (
                                                                                            message?.content_type == 'text' ?
                                                                                                message?.content.split('\n').map((line, index) => (
                                                                                                    <p className="chat_text first_user_txt" key={index}>
                                                                                                        {line.trim() === '' ? '\u00A0' : line}
                                                                                                        {'\n'}
                                                                                                    </p>
                                                                                                ))
                                                                                                :
                                                                                                message?.content_type == 'chat-pdf' ?
                                                                                                    <a href={message?.content} download={`${message?.content.split("/").pop().replace('.pdf', '')}.pdf`} target="_blank">
                                                                                                        <div className="pdf_content_cstm">
                                                                                                            <FaFileDownload size={20} color="#1B6392" /> {' '}
                                                                                                            {`${message?.content.split("/").pop()}`}
                                                                                                        </div>
                                                                                                    </a>
                                                                                                    :
                                                                                                    message?.content_type === "image-text" ? (
                                                                                                        <>
                                                                                                            <a href={message?.content?.split('6vs!==c')[0]} target="_blank" rel="noopener noreferrer">
                                                                                                                <img src={message?.content?.split('6vs!==c')[0]} width={200} alt="Attached content" />
                                                                                                            </a>
                                                                                                            {message?.content?.split('6vs!==c')[1]?.split('\n').map((line, index) => (
                                                                                                                <p className="chat_text first_user_txt" key={index}>
                                                                                                                    {line.trim() === '' ? '\u00A0' : line}
                                                                                                                </p>
                                                                                                            ))}
                                                                                                        </>
                                                                                                    ) : (
                                                                                                        <a href={message?.content} target="_blank" rel="noopener noreferrer">
                                                                                                            <img src={message?.content} width={200} alt="Attached content" />
                                                                                                        </a>
                                                                                                    )
                                                                                        )
                                                                                }

                                                                                <span className="cs_chat_time first">{message?.created_at}</span>
                                                                                {/* <span className="cs_chat_time first">October 14th 2024, 12:24 PM</span> */}

                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                        )
                                                    }) : <p className="chat-amin-all">No message</p>
                                            }

                                        </div>
                                    </div>

                                    {/* send message-input ------------------------ */}

                                    {
                                        image &&
                                        <div className="d-flex align-items-start gap-2 ms-5 mb-1">
                                            <img src={image} width={100} />

                                            <span onClick={() => setImage('')}>
                                                <RxCross2 size={20} style={{ cursor: 'pointer' }} />
                                            </span>

                                        </div>
                                    }

                                    {
                                        pdfSet &&
                                        <div className="cst_pdf_preview">
                                            <div className="ms-5 mb-1 cst_pdf">
                                                <FaFilePdf size={30} />
                                                <span className="pdf_preview">{pdfSet?.name}</span>
                                            </div>
                                            <span onClick={() => setPdfSet('')}>
                                                <RxCross2 size={20} style={{ cursor: 'pointer' }} />
                                            </span>
                                        </div>
                                    }

                                    <div className="meaasage-write">
                                        <Form.Control as="textarea" placeholder="Write a message"
                                            className="text-area-message"
                                            onChange={(e) => setMessage(e.target.value)}
                                            value={message}
                                            disabled={pdfSet}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && !e.shiftKey) {
                                                    e.preventDefault();
                                                    if (!imgSet && (message.trim() !== "")) {
                                                        if (currentChatName == 'user') {
                                                            sendMsgHandler();
                                                            setMessage("");
                                                        }
                                                        else if (currentChatName == 'group') {
                                                            sendGroupMsgHandler();
                                                            setMessage("");
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                        <div className="img-attach-send-upper d-flex">
                                            <div className="img-attach-send d-flex">
                                                <div className="image-pick">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageChange}
                                                        //     onClick={(event)=> { 
                                                        //         event.target.value = null
                                                        //    }}
                                                        style={{ display: 'none' }}
                                                        id="image-upload"
                                                    />
                                                    <label htmlFor="image-upload" className="image-pick" style={{ cursor: 'pointer' }}>
                                                        <CiImageOn />
                                                    </label>
                                                </div>
                                                <div className="attach-pick" style={{ cursor: 'pointer' }}>
                                                    <input
                                                        type="file"
                                                        accept=".pdf"
                                                        onChange={handlePdfChange}
                                                        style={{ display: 'none' }}
                                                        id="pdf-upload"
                                                    />
                                                    <label htmlFor="pdf-upload" className="image-pick" style={{ cursor: 'pointer' }}>
                                                        <RiAttachment2 />
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="enter-to-send"
                                                onClick={() => {
                                                    if (currentChatName === 'user') {
                                                        sendMsgHandler();
                                                        setMessage("");
                                                    } else if (currentChatName === 'group') {
                                                        sendGroupMsgHandler();
                                                        setMessage("");
                                                    }
                                                }}
                                            >
                                                <p>Press Enter to Send</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                :
                                <p className="chat-amin-all">No chat selected</p>
                        }
                    </div>
                </div>
            </div>

            <Modal show={show3} onHide={handleClose3} centered className='comm_modal delete_modal'>
                <Modal.Body>
                    <div className="inner_content">

                        <div className="modal_top_icon">
                            <RxCross2 color="red" style={{ cursor: 'pointer' }} />
                        </div>

                        <h5 className="heading">Delete Message?</h5>
                        <p className="discrp">Do you really want to delete this message?</p>


                        <div className="d-flex modal_two_btn">
                            <div className='d-flex align-items-center justify-content-center'>
                                <Button
                                    className="main_btn"
                                    onClick={() => setShow3(false)}
                                >
                                    No</Button>
                            </div>
                            <div className='d-flex align-items-center justify-content-center '>
                                <Button
                                    className="main_btn seconday_btn btn-primary"
                                    onClick={() => deleteMessageHandler(currentMessageSelect)}
                                >
                                    Yes</Button>
                            </div>
                        </div>



                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}


export default Chat_Emp;