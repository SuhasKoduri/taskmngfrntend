import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
const Reg = () => {
 let [data,setdata]=useState({"_id":"","name":"","pwd":"","dept":""})
 let [msg,setmsg]=useState("")
 let [err,seterr]=useState({"_id":"","pwd":"","name":""})
 let navigate=useNavigate()
 let fun=(e)=>{
    setdata({...data,[e.target.name]:e.target.value})
 }

 let validate=(data)=>{
    let nerr={"_id":"","pwd":"","name":""}
    let c=true
    if(!(data._id.includes("@")))
    {
        nerr._id="Check Your Email_id"
        c=false
    }
    if(!(data.pwd.length>7))
    {
        nerr.pwd="Check Your Password(Min length 7)"
        c=false
    }

    if(!(data.name.length>3))
    {
       nerr.name="Check Your Name(Min length 3)"
       c=false
    }
    seterr(nerr)
    return c
 }

 let add=()=>{
    if(validate(data))
    {
    axios.post("https://task-management-fn9g.onrender.com/reg",data).then((e)=>{
        setmsg(e.data.msg)
        setdata({"_id":"","name":"","pwd":"","dept":""})
        seterr({"_id":"","pwd":"","name":""})
        if(e.data.msg=="Registration Successful")
        {
         navigate("/")
        }
    }).catch((e)=>{
       setmsg(e.data.msg) 
    })
    }
 }
  return (
    <div className="Reg">
        <h1>{msg}</h1>
        <p>{err._id}</p>
        <input type="text" placeholder="Enter Your Email_ID" value={data._id} onChange={fun} name="_id" />
        <p>{err.name}</p>
        <input type="text" placeholder="Enter Your Name" value={data.name} onChange={fun} name="name" />
        <p></p>
        <select value={data.dept} onChange={fun} name="dept">
         <option value="" disabled>---SELECT---</option>
         <option value="HR">HR</option>
         <option value="IT">IT</option>
         <option value="ACC">ACC</option>
        </select>
        <p>{err.pwd}</p>
        <input type="password" placeholder="Enter Your Password" value={data.pwd} onChange={fun} name="pwd" />
        
        <button onClick={add}> Register</button>
    </div>
  )
}

export default Reg
