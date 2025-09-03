import React from "react";
import notFound from '../Assets/Images/404notFound2.png'

const NotFoundPage = () => {
    return(
        <div className="not-found-parent">
        <img src={notFound} className="not-found-child" />
        </div>
    )
}

export default NotFoundPage