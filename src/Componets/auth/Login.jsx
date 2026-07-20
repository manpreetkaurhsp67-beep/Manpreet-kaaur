import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import UserService from "../../services/UserService";

export default function Login() {   const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    let [loading, setLoading] = useState(false);
    const nav = useNavigate()


    async function submit(e) {
        try {
            e.preventDefault()
            setLoading(true)
            let payload = {
                email: email,
                password: password
            }
            let res = await UserService.login(payload)
            toast.success("Login Successful")
            setLoading(false)

            //navigate conditionally after login by checking res.userType

            if(res.userType == 1){
                nav('/admin')
            }else{
                nav('/')
            }

        } catch (error) {
            setLoading(false)
            console.log(error);
            toast.error(error.code)

        }
        finally {
            setLoading(false)
        }


    }
    return (
        <>
            <div className="contact_section layout_padding">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <h1 className="contact_taital">Login</h1>
                        </div>
                    </div>
                </div>

                <div className="container-fluid">
                    <div className="contact_section_2">
                        <form onSubmit={submit}>
                        <div className="row">
                            <div className="col-md-12">
                                <div className="mail_section_1">

                                    <input
                                        type="text"
                                        className="mail_text"
                                        placeholder="Your Email"
                                        name="Your Email"
                                        onChange={(e)=>{setEmail(e.target.value)}}
                                    />

                                    <input
                                        type="password"
                                        className="mail_text"
                                        placeholder="Your Password"
                                        name="Your Password"
                                        onChange={(e)=>{setPassword(e.target.value)}}
                                    />
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="d-flex justify-content-center mt-4">
                                    <button className="btn btn-danger" type="submit">
                                        Login
                                    </button>
                                </div>
                            </div>

                        </div>
                        </form>
                        <p className="text-center">Don't have an Account? <Link className="text-danger" to='/register'>Register Now</Link></p>
                    </div>
                </div>
            </div>

        </>
    )
}