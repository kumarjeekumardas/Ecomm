import React from 'react'
// import layout from './../components/layouts/layout';
import Layout from "./../components/layouts/layout"; // ✅ uppercase
import { Box, Card, CardActionArea, CardMedia, Typography } from '@mui/material';
import {MenuList} from '../data/data'
const manu = () => {
  return (
    <Layout>
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 3, // better spacing
      m: 5,
    }}
  >
    {MenuList.map((manu, index) => (
      <Card key={index} sx={{ height: 400, width:340, boxShadow: 3 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            image={manu.image}
            alt={manu.name}
            sx={{ height:300, objectFit: "cover" }}
          />
          <Typography
            variant="h6"
            gutterBottom
            component="div"
            sx={{ p: 2, textAlign: "center" }}
          >
            {manu.name}
          </Typography>
        </CardActionArea>
      </Card>
    ))}
  </Box>
</Layout>

  )
}

export default manu