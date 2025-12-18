import { useContext, useEffect } from "react"
import Ct from "./ct"
import { useNavigate } from "react-router-dom"

const Logout = () => {
    let navigate=useNavigate()
let obj=useContext(Ct)
useEffect(()=>{
    obj.stateUpd({"jwtoken":"","name":"","role":""})
    navigate("/")
},[])
  return (
    <div>log</div>
  )
}

export default Logout
