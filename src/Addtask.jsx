import { useContext, useEffect } from "react"
import Ct from "./ct"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import "./App.css"
const Addtask = () => {
  let [data,setData]=useState({"title":"","desc":"","dept":"","eid":""})
  let [emp,setemp]=useState([])
  let [msg,setMsg]=useState("")
    let obj=useContext(Ct)
        let navigate=useNavigate()
        useEffect(()=>{
            if(obj.state.role!="admin" && obj.state.jwtoken=="")
            {
                navigate("/")
            }
        },[])
        let fun=(e)=>{
          setData({...data,[e.target.name]:e.target.value})
        }

        let fun1=(e)=>{
          setData({...data,"eid":"","dept":e.target.value})
          axios.get(`https://task-management-fn9g.onrender.com/gettask/${e.target.value}`).then((res)=>{
            setemp(res.data)
          })
        }

        let addtask=()=>{
          axios.post("https://task-management-fn9g.onrender.com/addtask",data).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg=="Task Added")
            {
              setData({"title":"","desc":"","dept":"","eid":""})
            }
          })
        }
  return (
    <div className="Reg">
      <h4>{msg}</h4>
      <input type="text" name="title" value={data.title} placeholder="Enter Title Of Task" onChange={fun}/>
      <textarea name="desc" value={data.desc} onChange={fun} cols={20} rows={6}></textarea>
      <select name="dept" value={data.dept} onChange={fun1} style={{width:"200px"}}>
        <option value="" disabled>---SELECT---</option>
         <option value="HR">HR</option>
         <option value="IT">IT</option>
         <option value="ACC">ACC</option>
      </select>
      <select name="eid" value={data.eid} onChange={fun} style={{width:"250px"}}>
        <option value="" disabled>---SELECT---</option>
        {
          emp.map((obj)=>{
            if(obj.role=="emp")
            {
            return <option value={obj._id}>{obj._id}:{obj.name}</option>
            }
          })
        }
      </select>


      <button onClick={addtask}>ADD TASK</button>
    </div>
  )
}

export default Addtask
