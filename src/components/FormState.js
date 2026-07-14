import React, { useState } from "react";
import Card from "./Card";

const FormState = () => {
    const [form, setForm] = useState({
        full_name: "",
        email: "",
        password: "",
        password_confirmation: ""
      });

    const handleChange = (e) => {
        const {name,value} = e.target;

        setForm((prev) => ({
            ...prev,
            [name] : value
        }))
    }

    const handleSubmit = (e) =>{
        e.preventDefault();

        console.log(form);
    }

    return(
        <Card>
            <form id="info-form" onSubmit={handleSubmit}>
                <input 
                    id="full_name"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Full Name"
                />

                <input 
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                />

                <input 
                    id="password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                />

                <input 
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    value={form.password_confirmation}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                />

                <button type="submit">
                    Submit
                </button>
            </form>
        </Card>
    )
}

export default FormState;