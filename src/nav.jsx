import { useContext } from "react"
import {Link} from "react-router-dom"
import Ct from "./ct"
import Avatar from '@mui/material/Avatar';
import { deepOrange } from '@mui/material/colors';
const Nav = () => {
  let obj=useContext(Ct)
  return (
    <div className="nav">
        {obj.state.jwtoken==""&&<Link to={"/"}>Login</Link>}
        {obj.state.jwtoken==""&&<Link to={"/reg"}>Registration</Link>}
        {obj.state.role=="emp"&&<Link to={"/home"}>Home</Link>}
        {obj.state.role=="admin"&&<Link to={"/adminhome"}>Home</Link>}
        {obj.state.role=="admin"&&<Link to={"/addtask"}>Add Tasks</Link>}
        {obj.state.jwtoken!=""&&<Link to={"/logout"}>Logout</Link>}
        <Avatar sx={{ bgcolor: deepOrange[500] ,width: 34, height: 34}}>{obj.state.name.charAt(0)}</Avatar>
    </div>
  )
}

export default Nav
