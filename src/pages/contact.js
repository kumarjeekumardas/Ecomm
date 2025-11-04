import React from "react";
import layout from "./../components/layouts/layout";
import { Box, Typography, TextField, Button } from "@mui/material";
// import contact from './contact';
import "../styles/contact.css";

const contact = () => {
  return (
    <layout>
      <Box >
        <Typography sx={{ m: 10, color: "black", display: "flex" }}>
          <Box
            component="img"
            src="https://plus.unsplash.com/premium_photo-1683120730432-b5ea74bd9047?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Contact"
            sx={{
              width: "45%",
              height: "10%",
              marginLeft: "20px",

              display: "block",

              borderRadius: 1,

              "@media (max-width:600px)": {
                 width: "300px",
                 height: "350px",
                 ml:-5,
                
                
                },

             
            }}
          />

          <Box
            sx={{
              alignItems: "center",

              width: "250%",
              border: "2px red",
              p: 4,
            }}
          >
            <Box
              component="form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,

                p: 3,
                borderRadius: 2,

                "@media (max-width:600px)": {
                 width: "300px",
                 height: "auto",
                 mt:45, ml:-44,
                },
              }}
            >
              <TextField
                label="Full Name"
                variant="outlined"
                fullWidth
                required
              />
              <TextField
                label="Email"
                type="email"
                variant="outlined"
                fullWidth
                required
              />
              <TextField
                label="Message"
                variant="outlined"
                fullWidth
                multiline
                rows={4}
                required
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: "bold",
                }}
              >
                Message
              </Button>
            </Box>
          </Box>
        </Typography>
      </Box>
    </layout>
  );
};

export default contact;
