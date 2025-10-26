import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Checkbox,
  FormGroup,
  Paper,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveUser } from "../redux/slices/userSlice";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    hobbies: [],
    country: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleHobbiesChange = (e) => {
    const { value, checked } = e.target;
    let newHobbies = [...formData.hobbies];

    if (checked) {
      newHobbies.push(value);
    } else {
      newHobbies = newHobbies.filter((hobby) => hobby !== value);
    }

    setFormData({ ...formData, hobbies: newHobbies });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(saveUser(formData));
    navigate("/profile");
  };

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
          maxWidth: 450,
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
          Register
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="normal"
            value={formData.name}
            onChange={handleChange}
            required
            InputLabelProps={{ style: { color: "#ccc" } }}
            InputProps={{
              style: { color: "#fff", borderColor: "#04BFAD" },
            }}
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
            InputLabelProps={{ style: { color: "#ccc" } }}
            InputProps={{
              style: { color: "#fff" },
            }}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
            InputLabelProps={{ style: { color: "#ccc" } }}
            InputProps={{
              style: { color: "#fff" },
            }}
          />

          <FormControl sx={{ mt: 2 }}>
            <FormLabel sx={{ color: "#04BFAD" }}>Gender</FormLabel>
            <RadioGroup
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              row
            >
              <FormControlLabel
                value="male"
                control={<Radio sx={{ color: "#04BFAD" }} />}
                label="Male"
              />
              <FormControlLabel
                value="female"
                control={<Radio sx={{ color: "#04BFAD" }} />}
                label="Female"
              />
            </RadioGroup>
          </FormControl>

          <FormControl sx={{ mt: 2 }}>
            <FormLabel sx={{ color: "#04BFAD" }}>Hobbies</FormLabel>
            <FormGroup row>
              {["Reading", "Sports", "Music"].map((hobby) => (
                <FormControlLabel
                  key={hobby}
                  control={
                    <Checkbox
                      value={hobby}
                      checked={formData.hobbies.includes(hobby)}
                      onChange={handleHobbiesChange}
                      sx={{
                        color: "#04BFAD",
                        "&.Mui-checked": { color: "#04BFAD" },
                      }}
                    />
                  }
                  label={hobby}
                />
              ))}
            </FormGroup>
          </FormControl>

          <FormControl fullWidth sx={{ mt: 3 }}>
            <InputLabel sx={{ color: "#04BFAD" }}>Country</InputLabel>
            <Select
              name="country"
              value={formData.country}
              onChange={handleChange}
              sx={{
                color: "#fff",
                ".MuiOutlinedInput-notchedOutline": {
                  borderColor: "#04BFAD",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#038C7F",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#04BFAD",
                },
              }}
            >
              <MenuItem value="Egypt">Egypt</MenuItem>
              <MenuItem value="USA">USA</MenuItem>
              <MenuItem value="UK">UK</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              py: 1.2,
              backgroundColor: "#04BFAD",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#038C7F" },
            }}
          >
            Submit
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Register;
