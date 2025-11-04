import React from "react";
import Layout from "./../components/layouts/layout";
import { Box } from '@mui/material';
import { Link } from "react-router-dom";
import "../styles/home.css";



// import Banner from "..src/image/banner.jpeg";


const home = () => {
  return (
    <layout>
       <div className="home"  style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1747292718361-c838a9968ec7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    // margin-top: "0";
    mt:"50"
    
   }}
>
        <div className="container">
         <h1>  WElCOME TO  <br /> KUMARJEE.COM</h1>
         <p> India’s Street Food Love</p>
         <Link to ="/manu"> <button> Order Now</button></Link>
         
        </div>

       </div>
    </layout>
  )
}

export default home
