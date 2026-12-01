import {cookies} from "cookie-parser"

const authmiddleware = (req,res,next)=>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Unauthorized"})
    }
    next();
}

export default authmiddleware;