import axios from "axios";
import { useState } from "react";

export const Login = () => {

    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = async (e)=>{
        e.preventDefault();
        const response = await axios.post("http://localhost:3000/api/login",{
            email,
            password
        })
        try{
            if(response.data){
                console.log("Login Successfully",response.data.user)
            }
        }catch(error){
            console.log("Login Failed",error)
        } 
    }
  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Login Account</h2>
            <hr className="w-50 mx-auto" />
            <div className="w-50 mx-auto bg-dark text-light p-5 rounded">
                <h4 className="text-center">Account Details</h4>
                <hr className="w-50 mx-auto mb-3" />
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div className="mb-3 text-end">
                        <input type="checkbox" className="form-check-input" /> 
                        <label className="form-check-label"> Show Password</label>
                    </div>
                    <div className="text-center">
                        <button className="btn btn-outline-light w-50" type="submit">Login</button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default Login
