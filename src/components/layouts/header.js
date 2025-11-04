import React,{useState} from "react";
import { AppBar, Box, Drawer, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import "../../styles/header.css"; // ✅ fixed path
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

const Header = () => {
  const [mobileOpen, setMobileOpen] =useState(false)
  const handleDrawerToggle=()=>{
    setMobileOpen(!mobileOpen)
  }
  const drawer=(
    <Box onclik={handleDrawerToggle} sx={{textAlign:'centre'}}> 

     <Typography  color={"black"} variant="h6"  sx={{ flexGrow: 1, mt:2,ml:1 }}>
            KUMARJEE.COM

          </Typography>
          {/* <Box   sx={{display:{xs:"none", sm:"block"}}} > */}
            <ul className="mobilenabar_menu">
               <li>
                <Link to="/">Home</Link>
               </li>
               <li>
                <Link to="/about">About</Link>
               </li>
               <li>
                <Link to="/manu">Menu</Link>
               </li>
               <li>
                <Link to="/contact">Contact</Link>
               </li>


               
            </ul>
          </Box>
    // </Box>
    
  )
  return (
    <Box>
      <AppBar component={"nav"} sx={{bgcolor:"black"}}>
        <Toolbar>
          <IconButton  color="inherit" aria-lebel="open drawer" edge="start" sx={{mr:2,display:{sm:"none"}}}
          onClick={handleDrawerToggle} >
            <FormatListBulletedIcon/>
          </IconButton>
          <Typography color={"white"} variant="h6" sx={{flexGrow:1}}>
            KUMARJEE.COM

          </Typography>
          <Box   sx={{display:{xs:"none", sm:"block"}}} >
            <ul className="nabar_menu">
               <li>
                <Link to="/">Home</Link>
               </li>
               <li>
                <Link to="/about">About</Link>
               </li>
               <li>
                <Link to="/manu">Menu</Link>
               </li>
               <li>
                <Link to="/contact">Contact</Link>
               </li>


               
            </ul>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer variant="temporary" open={mobileOpen}
        onClose={handleDrawerToggle}sx={{display:{xs:'block',sm:'none'},
        "& .MuiDrawer-paper":{
            boxSizing:"border-box",
            width:"240px",
            
        },}}>
          {drawer}
        </Drawer>

      </Box>
      {/* <Toolbar/> */}
    </Box>
  );
};

export default Header; // ✅ Capitalized component
