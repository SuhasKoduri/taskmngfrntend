import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
const Forgot = () => {
    let [data,setData]=useState({"_id":"","otp":"","pwd":""})
    let [msg,setMsg]=useState("")
    let [f,setF]=useState(0)
    let navigate=useNavigate()
    let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    let sotp=()=>{
        axios.get(`https://task-management-fn9g.onrender.com/fpwd/${data._id}`).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg=="OTP Sent")
            {
                setF(1)
            }
        }).catch((err)=>{
            console.log(err)
            setMsg("Couldn't Process Your Request Please Try Again Later")
        })
    }

    let votp=()=>{
        axios.post(`https://task-management-fn9g.onrender.com/fpwd`,data).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg=="OTP VERIFIED")
            {
                setF(2)
            }
        }).catch((err)=>{
            console.log(err)
            setMsg("Couldn't Process Your Request Please Try Again Later")
        })
    }

    let respwd=()=>{
        console.log(data)
        axios.post(`https://task-management-fn9g.onrender.com/respwd`,data).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg=="Password Reset Successfull")
            {
                console.log(data);
                navigate("/")
            }
        }).catch((err)=>{
            console.log(err)
            setMsg("Couldn't Process Your Request Please Try Again Later")
        })
    }
  return (
    <div>
        <div>{msg}</div>
        {
        f==0&&<>
        <input type="text" name="_id" onChange={fun} placeholder="Enter Your ID"/>
        <button onClick={sotp}>Send OTP</button>
        </>
        }
        {
        f==1&&<>
        <input type="text" name="otp" onChange={fun} placeholder="Enter Your OTP"/>
        <button onClick={votp}>Verify OTP</button>
        </>
}
{
        f==2&&<>
        <input type="password" name="pwd" onChange={fun} placeholder="Enter Your New Password"/>
        <button onClick={respwd}>Reset Password</button>
        </>
}
        
    </div>
  )
}

export default Forgot
