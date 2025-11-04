import { Box, Typography } from '@mui/material';
import React from 'react'
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const footer = () => {
  return (
    <>
      <Box sx={{textAlign:'center',bgcolor:'black',color:'white',p:3}}>
        <Box sx={{my:3,"& svg":{fontSize:"50px", cursor:"Pointer",mr:2},
    "& svg:hover":{
        color:"red", transform:'translateX(5px)',
        transition:'all 400ms'
    }}}>
         {/*icon*/}
         <InstagramIcon/>
         <TwitterIcon/>

         <GitHubIcon/>
         <WhatsAppIcon/>
        </Box>
        <Typography variant="h5" sx={{"@media(max-width:600px)":{
            fontSize:"1rem",
        },
        }}>
            All Right Reserved & daskumarjee@gmail.com
        </Typography>
      </Box>

    </>
  );
};

export default footer