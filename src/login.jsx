import axios from "axios"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Ct from "./ct"
const Login = () => {
    let [data,setdata]=useState({"_id":"","pwd":""})
    let [msg,setmsg]=useState("")
    let obj=useContext(Ct)
    let Navigate=useNavigate()
    let fun=(e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }
    let add=()=>{
        axios.post("https://task-management-fn9g.onrender.com/login",data).then((e)=>{
            setmsg(e.data.msg)
            obj.stateUpd(e.data)
            if(e.data.jwtoken)
            {
                if(e.data.role=="emp")
                {
                    Navigate("/home")
                }
                else{
                    Navigate("/adminhome")
                }
            }

        }).catch(()=>{
            setmsg("Couldn't Login")
            
        })
    }
  return (
    <div className="login">
        <h1 style={{color:"crimson"}}>{msg}</h1>
        <input type="text" placeholder="Enter Your Email_ID" value={data._id} onChange={fun} name="_id" />
        <input type="password" placeholder="Enter Your Password" value={data.pwd} onChange={fun} name="pwd" />
        <button onClick={add}> Login</button>
        <Link to={"/fpwd"}>Forgot Password</Link>
    </div>
  )
}

export default Login
