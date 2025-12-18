import { useContext, useEffect, useState } from "react"
import Ct from "./ct"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./App.css"
const Adminhome = () => {
    let obj=useContext(Ct)
    let navigate=useNavigate()
    let [data,setData]=useState([])
    let [msg,setMsg]=useState("")
    let [f,setF]=useState(true)
    useEffect(()=>{
        if(obj.state.role!="admin" && obj.state.jwtoken=="")
        {
            navigate("/")
        }
        else{
          axios.get("https://task-management-fn9g.onrender.com/disp").then((res)=>{
            setData(res.data)
            setMsg(res.data.msg)
          }).catch(()=>{
            setMsg("Failed To Retrive The Data")
          })
        }
    },[f])

    let del=(tid)=>{
      axios.delete(`https://task-management-fn9g.onrender.com/del/${tid}`).then((res)=>{
        setF(!f)
      }).catch((err)=>{
        console.log(err)
      })
    }

    
    let reas=(tid)=>{
      navigate(`/reas/${tid}`);

    }



  return (
    <div className="con"> 
      {
        data.length>0 && <table border={1} className="tab">
          <tr>
            <th>SNO</th>
            <th>EID</th>
            <th>TITLE</th>
            <th>DESCRIPTION</th>
            <th>STATUS</th>
          </tr>
          {
            data.map((obj,ind)=>{
              return(
                <tr>
                  <td>{ind+1}</td>
                  <td>{obj.eid}</td>
                  <td>{obj.title}</td>
                  <td>{obj.desc}</td>
                  <td style={{color:obj.status === "accepted"? "orange": obj.status === "created"? "blue": obj.status === "rejected"? "red": obj.status === "completed"?"green": "black"}}>{obj.status}</td>
                  {
                    obj.status=="rejected" && <td><button onClick={()=>del(obj._id)} className="btn">DELETE</button> <button onClick={()=>reas(obj._id)} className="btn">REASSIGN</button></td>
                  }
                </tr>
              )
            })
          }
        </table>
      }
   </div>
  )
}

export default Adminhome
