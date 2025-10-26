import React from "react";
import { useSelector } from "react-redux";
import { Box, Typography, Paper } from "@mui/material";

const Profile = () => {
  const user = useSelector((state) => state.user.data);

  if (!user) {
    return (
      <h2 style={{ textAlign: "center", color: "#fff" }}>No Data Found</h2>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 6,
        px: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 500,
          p: 4,
          borderRadius: "16px",
          backgroundColor: "#012626",
          color: "#fff",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          sx={{ fontWeight: "bold", color: "#04BFAD" }}
        >
          Profile
        </Typography>

        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong style={{ color: "#04BFAD" }}>Name:</strong> {user.name}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong style={{ color: "#04BFAD" }}>Email:</strong> {user.email}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong style={{ color: "#04BFAD" }}>Password:</strong> {user.password}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong style={{ color: "#04BFAD" }}>Gender:</strong> {user.gender}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong style={{ color: "#04BFAD" }}>Hobbies:</strong>{" "}
          {user.hobbies?.join(", ")}
        </Typography>
        <Typography variant="body1">
          <strong style={{ color: "#04BFAD" }}>Country:</strong> {user.country}
        </Typography>
      </Paper>
    </Box>
  );
};

export default Profile;
