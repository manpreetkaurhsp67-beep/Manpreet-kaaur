import { useState } from "react";

import { toast } from 'react-toastify'

import { useNavigate } from 'react-router-dom'
import UserService from "../../services/UserService";


export default function Register() {

    const nav = useNavigate();


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    async function submitForm(e) {
        e.preventDefault();
        let payload = {
            name: name,
            email: email,
            phone: phone,
            password: password
        }

        await UserService.register(payload)
        toast.success("Registeration Successful")
        nav('/login')
    }

    return (
        <>
            <div className="contact_section layout_padding">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <h1 className="contact_taital">Register</h1>
                        </div>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="contact_section_2">
                        <form onSubmit={submitForm}>
                        <div className="row">
                            <div className="col-md-12">
                                <div className="mail_section_1">
                                    <input
                                        type="text"
                                        className="mail_text"
                                        placeholder="Your Name"
                                        name="Your Name"
                                        onChange={(e)=>setName(e.target.value)}
                                    />

                                    <input
                                        type="text"
                                        className="mail_text"
                                        placeholder="Contact"
                                        name="Contact"
                                        onChange={(e)=>setPhone(e.target.value)}
                                    />

                                    <input
                                        type="email"
                                        className="mail_text"
                                        placeholder="Your Email"
                                        name="Your Email"
                                        onChange={(e)=>setEmail(e.target.value)}
                                    />

                                    <input
                                        type="password"
                                        className="mail_text"
                                        placeholder="Enter Password"
                                        name="Password"
                                        onChange={(e)=>setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="col-12">
                                <div className="d-flex justify-content-center my-4">
                                    <button className="btn btn-danger" type="submit">
                                        Register
                                    </button>
                                </div>
                            </div>
                        </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}