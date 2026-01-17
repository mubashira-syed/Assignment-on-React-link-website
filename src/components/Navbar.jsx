import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
// icons
import { FaBeer } from "react-icons/fa";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { FaRegHeart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";


function Navbar() {
  return (
    <div className='main'>
     <div style={{backgroundColor:"rgb(247, 100, 59)", height:"20px", marginTop:"5px"}}>
      <center><h6>The Sale is now live at up to 40% off. Take home your favourites and 
        <Link className="link" to = '/' style={{textDecoration:"underline", fontWeight:"bold"}} > shop here.</Link>
      </h6></center>
     </div>
   
    <div className='nvbr2'>
      <div style={{marginleft:"10px"}}><h3>SAADI</h3></div>
      <div className='linkss'> 
        <Link className="link" to = '/' style={{color:"brown", marginLeft:"50px"}}> Sale </Link>
      <Link className="link" to = '/aboutme' >new arrivals </Link>
      <Link className="link" to = '/' > ready to wear </Link>
      <Link className="link" to = '/aboutme' > lawn </Link>
      <Link className="link" to = '/'> kids </Link>
      </div>
      <div className='linkss'> 
        <Link to = '/' style={{color:"brown"}}>
        <i class="fi fi-br-search"></i> </Link>
      <Link to = '/aboutme' style={{color:"black"}}>
      <button style={{display:"flex", alignItems:"center", gap:"5px", backgroundColor:"white", border:"none", fontSize:"14px"}}>
      {/* magnify glass icons */}
      <input className='inputnavbr' type="text"  />
      <HiMagnifyingGlass />
      </button>
       </Link>
      <Link to = '/contact' style={{color:"black"}}> 
      {/* icon  */}
      <FaRegHeart /> </Link>
      <Link to = '/Lawn' style={{color:"black"}}> 
      {/* icon  */}
      <FaRegUser /> </Link>
      <Link to = '/Kids' style={{color:"black"}}>  
      {/* icon  */}
      <IoCartOutline /> </Link>
      </div>

    </div>
    </div>
  )
}

export default Navbar