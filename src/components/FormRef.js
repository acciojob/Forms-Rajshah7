import React, { useRef } from "react";
import Card from "./Card";
const FormRef = () => {

    const fullName = useRef();
    const email = useRef();
    const password = useRef();
    const confirmPassword = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(fullName.current.value);
        console.log(email.current.value);
        console.log(password.current.value);
        console.log(confirmPassword.current.value);
    }

    return (
        <Card>
            <form id="info-form" onSubmit={handleSubmit}>

                <input 
                    id="full_name"
                    ref={fullName}
                    placeholder="Full Name"
                />

                <input 
                    id="email"
                    ref={email}
                    placeholder="Email"
                />

                <input 
                    id="password"
                    ref={password}
                    type="password"
                    placeholder="Password"
                />

                <input 
                    id="password_confirmation"
                    ref={confirmPassword}
                    type="password"
                    placeholder="Confirm Password"
                />

                <button type="submit">
                    Submit
                </button>
            </form>
        </Card>
    )
}

export default FormRef;