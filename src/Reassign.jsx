import { useContext, useEffect, useState } from "react"
import Ct from "./ct"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

const Reassign = () => {
    let obj=useContext(Ct)
    let navigate=useNavigate()
    useEffect(()=>{
            if(obj.state.role!="admin" && obj.state.jwtoken=="")
            {
                navigate("/")
            }
        },[])

    let [data,setData]=useState({"dept":"","eid":""})
    let [emp,setemp]=useState([])
    let {tid}=useParams()
    let fun=(e)=>{
              setData({...data,[e.target.name]:e.target.value})
            }
    
    let fun1=(e)=>{
              setData({...data,"eid":"","dept":e.target.value})
              axios.get(`https://task-management-fn9g.onrender.com/gettask/${e.target.value}`).then((res)=>{
                setemp(res.data)
              })
            }

    let upd=()=>{
        axios.post(`https://task-management-fn9g.onrender.com/reas/${tid}`,data).then((res)=>{
            console.log(res.data)
            navigate("/adminhome")
        }).catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div className="con1">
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
        <button onClick={upd}>UPDATE</button>

    </div>
  )
}

export default Reassign
