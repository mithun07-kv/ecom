import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Stack
} from "@mui/material";

export default function Task() {
  const [userData, setUserData] = useState({
    product: "",
    price: "",
    category: "",
  });

  const [allData, setAllData] = useState([]);

  const handleSubmit = () => {
    setAllData([...allData, userData]);
    setUserData({
      product: "",
      price: "",
      category: "",
    });
    alert("Form submitted successfully");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" gutterBottom>
        
      </Typography>

      {/* FORM */}
      <Stack spacing={2}>
        <TextField
          label="Product"
          value={userData.product}
          onChange={(e) =>
            setUserData({ ...userData, product: e.target.value })
          }
          fullWidth
        />

        <TextField
          label="Price"
          type="number"
          value={userData.price}
          onChange={(e) =>
            setUserData({ ...userData, price: e.target.value })
          }
          fullWidth
        />

        <TextField
          label="Category"
          value={userData.category}
          onChange={(e) =>
            setUserData({ ...userData, category: e.target.value })
          }
          fullWidth
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Stack>

      {/* OUTPUT CARDS */}
      <Box mt={5}>
        <Grid container spacing={2}>
          {allData.map((item, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6">
                    {item.product}
                  </Typography>

                  <Typography variant="body2">
                    <strong>Price:</strong> ₹{item.price}
                  </Typography>

                  <Typography variant="body2">
                    <strong>Category:</strong> {item.category}
                  </Typography>

                  <Typography variant="body2">
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
