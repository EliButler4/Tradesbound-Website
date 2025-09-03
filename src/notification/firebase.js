import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {

        apiKey: "AIzaSyDBNUgCro5gzJ1d6Jo0rrlbshRcC-2nMvg",
        authDomain: "tradesbound-2da89.firebaseapp.com",
        projectId: "tradesbound-2da89",
        storageBucket: "tradesbound-2da89.firebasestorage.app",
        messagingSenderId: "230798886910",
        appId: "1:230798886910:web:009f59b947ef07e7a562af",
        measurementId: "G-RQXKLX79B3"
//         apiKey: "AIzaSyC7bgaMFwFTNIXzM9hyHvtqFgOKRHw5F-E",

//   authDomain: "tradesbound.firebaseapp.com",

//   projectId: "tradesbound",

//   storageBucket: "tradesbound.firebasestorage.app",

//   messagingSenderId: "655888303351",

//   appId: "1:655888303351:web:2da230c293da90bf9abff2",

//   measurementId: "G-GZJSNZZQFV"

      
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const generateToken = async () => {
    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
        try {
            let token = await getToken(messaging, {
                vapidKey: process.env.REACT_APP_VAP_ID
            })
            return token;
        }
        catch (error) {
            console.error('Error retrieving token:', error);
        }
    }
}


