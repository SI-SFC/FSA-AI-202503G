import { useState } from "react"

const SignUp = () => {

    const [username,setUsername] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [confirmpassword,setConfirmpassword] = useState("")

  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Create Account</h2>
            <hr className="w-50 mx-auto" />
            <div className="w-50 mx-auto bg-info p-5 rounded">
                <form>
                    <div className="mb-3">
                        <label>Username</label>
                        <input type="text" className="form-control" placeholder="Enter Your UserName" />
                    </div>
                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email" className="form-control" placeholder="Enter Your Email Address" />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="Enter Your Password" />
                    </div>
                    <div className="mb-3">
                        <label>Confirm Password</label>
                        <input type="password" className="form-control" placeholder="Enter Your Confirm Password" />
                    </div>
                    <div className="text-center">
                        <button className="btn btn-success w-50">SignUp</button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}
export default SignUp