import React from "react";
import Layout from "./../components/layouts/layout"; // ✅ Capitalized import
import { Box, Typography } from "@mui/material";

const about = () => {
  return (
    <layout>
      <Box sx={{my:15,textAlign:"center" ,  "& h4":{fontWeight:"bold",}}}>
        <Typography variant="h4">Welcome my KUMARJEE.COM </Typography>
        <Box  sx={{textAlign:"justify",p:4, fontFeatureSettings:"normal",fontSize:"1.4rem"}} >
          React is a popular JavaScript library for building interactive and
          dynamic user interfaces (UIs) in web applications, focusing on
          components and a virtual DOM for efficient rendering. Developed by
          Meta (formerly Facebook), it enables developers to create reusable UI
          blocks called components, manage application state, and efficiently
          update the UI through a lightweight Virtual DOM before applying
          changes to the actual browser DOM. Its component-based architecture
          and JSX syntax simplify development, and its extensive ecosystem
          supports building single-page apps, mobile applications with React
          Native, and complex web experiences using frameworks like React is a popular JavaScript library for building interactive and
          dynamic user interfaces (UIs) in web applications, focusing on
          components and a virtual DOM for efficient rendering. Developed by
          Meta (formerly Facebook), it enables developers to create reusable UI
          blocks called components, manage application state, and efficiently
          update the UI through a lightweight Virtual DOM before applying
          changes to the actual browser DOM. Its component-based architecture
          and JSX syntax simplify development, and its extensive ecosystem
          supports building single-page apps, mobile applications with React
          Native, and complex web experiences using frameworks like

           <br />
          React is a popular JavaScript library for building interactive and
          dynamic user interfaces (UIs) in web applications, focusing on
          components and a virtual DOM for efficient rendering. Developed by
          Meta (formerly Facebook), it enables developers to create reusable UI
          blocks called components, manage application state, and efficiently
          update the UI through a lightweight Virtual DOM before applying
          changes to the actual browser DOM. Its component-based architecture
          and JSX syntax simplify development, and its extensive ecosystem
          supports building single-page apps, mobile applications with React
          Native, and complex web experiences using frameworks like React is a popular JavaScript library for building interactive and
          dynamic user interfaces (UIs) in web applications, focusing on
          components and a virtual DOM for efficient rendering. Developed by
          Meta (formerly Facebook), it enables developers to create reusable UI
          blocks called components, manage application state, and efficiently
          update the UI through a lightweight Virtual DOM before applying
          changes to the actual browser DOM. Its component-based architecture
          and JSX syntax simplify development, and its extensive ecosystem
          supports building single-page apps, mobile applications with React
        </Box>


        
      </Box>
    </layout>
  );
};

export default about;
