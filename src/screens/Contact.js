import React from "react";
import { Navigate } from "react-router-dom";

function Contacts() {
    return (
        <div>
            <h1> this is Contact screen</h1>
            <Navigate to="/userlist"></Navigate>

        </div>
    )
}

export default Contacts;