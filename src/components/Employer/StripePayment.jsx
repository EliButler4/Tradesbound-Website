import React, { useState } from 'react'
import axios from 'axios';
import { Elements, CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BASE_URL, CREATE_SUBSCRIPTION_PLAN_PAYMENT } from '../../API';

const apiUrl = process.env.REACT_APP_STRIPE_KEY
const stripePromise = loadStripe(apiUrl);

const CheckoutForm = ({data, navigateto}) => {
    const stripe = useStripe();
    const elements = useElements();

    const [isCardValid, setIsCardValid] = useState(false);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    let token = localStorage.getItem("token");

    const handleChange = (event) => {
        setIsCardValid(event.complete);
    };


    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) {
            navigate('/employer/premium-plan');
            return;
        }

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card: elements.getElement(CardElement),
        });
        if (error) {
            console.log("[error]", error);
            return;
        } else {

            setLoading(true)
            try {
                const response = await fetch(BASE_URL + CREATE_SUBSCRIPTION_PLAN_PAYMENT, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        price_id: data?.price_id,
                        plan_id: data?.plan_id,
                        amount: data?.amount,
                        payment_method: paymentMethod?.id,
                    }),
                });

                const result = await response.json();

                if (result.status === false) {
                    toast.error(result.error);
                    navigate('/employer/premium-plan', {state : {data : false}});
                   navigate(navigateto == 'jobPostStatus' ? '/employer/job-post-status' : '/employer/premium-plan', {state : {data : false}});
                }


                if (result.status === true) {
                    toast.success(result.message || "Payment succeeded!");
                    navigate(navigateto == 'jobPostStatus' ? '/employer/job-post-status' : '/employer/premium-plan', {state : {data : true}});
                } else {
                    throw new Error('Payment failed.');
                }

            } catch (error) {
                navigate(navigateto == 'jobPostStatus' ? '/employer/job-post-status' : '/employer/premium-plan');
            } finally {
                setLoading(false);
            }

        };
    }

    const styles = {
        cst_payment_outer:{
            minHeight:'100vh',
            display:'flex',
            alignItems:'center',
            justifyContent:'center'
        },
        container: {
            width:'100%',
            maxWidth: '600px',
            margin: 'auto',
            padding: '40px',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            backgroundColor: '#ffffff',
        },
        header: {
            textAlign: 'center',
            marginBottom: '20px',
            color: '#333',
        },
        form: {
            display: 'flex',
            flexDirection: 'column',
        },
        cardElement: {
            marginBottom: '20px',
        },
        button: {
            padding: '12px',
            border: 'none',
            color: '#ffffff',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            borderWidth: 1,
            borderColor: '#1b6392', 
            backgroundColor: '#1b6392', 
            paddingVertical: 14,
            paddingHorizontal: 33,
            borderRadius: 10,
            marginTop:15
            
        },
        buttonDisabled: {
            backgroundColor: '#cccccc',
            cursor: 'not-allowed',
        },
        buttonHover: {
            backgroundColor: '#0056b3',
        },
    };

 
    return (
        <div style={styles.cst_payment_outer}>

        <div style={styles.container}>
            
            <h2 style={styles.header}>Complete Your Payment</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <CardElement options={{ style: styles.cardElement }} onChange={handleChange} />
                <button
                    type="submit"
                    disabled={!stripe || !elements}
                    style={{
                        ...styles.button,
                        ...(stripe && isCardValid ? {} : styles.buttonDisabled),
                    }}
                >
                    {loading ? 'Processing...' : 'Pay'}
                </button>
            </form>
            <div className="cst_payment_back_wrapper">
                <button className='cst_payment_back_btn' onClick={() => navigate(navigateto == 'jobPostStatus' ? '/employer/job-post-status' : '/employer/premium-plan')}>Back</button>
            </div>
        </div>
        </div>
    );
};

const StripePayment = () => {
    const location = useLocation();
    const plan = location.state.data;
    const navigateFrom = location.state.from;

    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm data={plan} navigateto={navigateFrom} />
        </Elements>
    )
}

export default StripePayment;


