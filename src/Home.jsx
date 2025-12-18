import { useContext, useEffect } from "react"
import Ct from "./ct"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import "./App.css"
const Home = () => {
  let obj=useContext(Ct)
  let navigate=useNavigate()
  let [crtask,setcrtask]=useState([])
  let [pentask,setpentask]=useState([])
  let [cmptask,setcmptask]=useState([])
  let [f,setF]=useState(true)
  useEffect(()=>{
    if(obj.state.jwtoken=="")
    {
      navigate("/")
    }
    else{
      axios.get(`https://task-management-fn9g.onrender.com/home/${obj.state.eid}`).then((res)=>{
        if(res.data.length>0)
        {
          setcrtask(res.data.filter((obj)=>obj.status=="created"))
          setpentask(res.data.filter((obj)=>obj.status=="accepted"))
          setcmptask(res.data.filter((obj)=>obj.status=="completed"))
        }
      })
    }
  },[f])


  let cst=(eid,st)=>{
    axios.get(`https://task-management-fn9g.onrender.com/updst/${eid}/${st}`).then(()=>{
      setF(!f)
    })
  }
  return (
    <div className="con">
      {
      crtask.length>0 && <>
      <h1>Tasks That Are Assigned To You </h1>
      <div className="cards">
      {
        crtask.map((obj)=>{
          return <div className="card">
          <h2>{obj.title}</h2>
          <p>{obj.desc}</p>
          <div className="btn">
          <button onClick={()=>cst(obj._id,"accepted")}>Accept</button>
          <button onClick={()=>cst(obj._id,"rejected")}>Reject</button>
          </div>
          </div>
          
        })
      }
      </div>
      </>
      }




      {
      pentask.length>0 && <>
      <h1>Tasks That Are Pending By You </h1>
      <div className="cards">
      {
        pentask.map((obj)=>{
          return <div className="card">
          <h2>{obj.title}</h2>
          <p>{obj.desc}</p>
          <button onClick={()=>cst(obj._id,"completed")}>Mark As Complete</button>
          </div>
        })
      }
      </div>
      </>
      }







      {
      cmptask.length>0 && <>
      <h1>Tasks That Are Completed By You </h1>
      <div className="cards">
      {
        cmptask.map((obj)=>{
          return <div className="card">
          <h2>{obj.title}</h2>
          <p>{obj.desc}</p>
          </div>
        })
      }
      </div>
      </>
      }



      {crtask.length==0&&pentask.length==0&&cmptask.length==0&&<h1>TASKS ARE YET TO BE ASSIGNED</h1>}
    </div>
  )
}

export default Home
