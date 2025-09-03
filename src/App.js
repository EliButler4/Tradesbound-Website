import React, { useEffect } from 'react';
import './App.css';
import './Responsive.css';
import { HashRouter as Router } from 'react-router-dom';
import RoutesComponent from './RoutesComponent';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { generateToken, messaging } from './notification/firebase';
import { getMessaging, isSupported, onMessage } from 'firebase/messaging';

function App() {
 
  useEffect(() => {
    onMessage(messaging, (payload) => {
      console.log('Message received:', payload);
      toast(`📣 ${payload.notification.title}`, {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    });
  
  }, []); 

  return (
    <>
    <Router>
      <RoutesComponent />
      <ToastContainer style={{fontSize:'14px'}}/>
    </Router>
    </>
  );
}
  
export default App;