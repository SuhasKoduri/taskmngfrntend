import {BrowserRouter, Route, Routes, useNavigate} from "react-router-dom"
import Nav from "./nav"
import login  from "./login"
import Reg from "./reg"
import "./App.css"
import Home from "./Home"
import {  useState } from "react"
import Ct from "./ct"
import Adminhome from "./Adminhome"
import Addtask from "./Addtask"
import Logout from "./logout"
import Forgot from "./forgot"
import Reassign from "./Reassign"
const App = () => {
  let [state,setstate]=useState({"jwtoken":"","name":"","role":"","eid":""})
  let stateUpd=(obj)=>{
    setstate({...state,...obj})
  }
  let obj={"state":state,"stateUpd":stateUpd}
  return (
    <div className="maincon">
       <BrowserRouter>
       <Ct.Provider value={obj}>
       <Nav />
       <Routes>
        <Route path="/" Component={login}/>
        <Route path="/reg" Component={Reg}/>
        <Route path="/home" Component={Home}/>
        <Route path="/adminhome" Component={Adminhome}/>
        <Route path="/addtask" Component={Addtask}/>
        <Route path="/logout" Component={Logout}/>
        <Route path="/fpwd" Component={Forgot}/>
        <Route path="/reas/:tid" Component={Reassign}/>
       </Routes>
       </Ct.Provider>
       </BrowserRouter>     
    </div>
  )
}
export default App