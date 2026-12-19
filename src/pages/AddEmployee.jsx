import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert
} from "@mui/material";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    position: "",
    salary: "",
    dno: ""
  });

  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/add-employee", employee);

      setStatus("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

      // Reset form
      setEmployee({
        name: "",
        email: "",
        position: "",
        salary: "",
        dno: ""
      });

    } catch (err) {
      console.log(err);
      setStatus("error");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(to right, #4b6cb7, #182848)" // 🎨 Background
      }}
    >
      <Card
        sx={{
          width: 400,
          borderRadius: 3,
          boxShadow: 6,
          p: 2,
          backgroundColor: "#ffffff"
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            sx={{ mb: 2, textAlign: "center", fontWeight: "bold" }}
          >
            Add Employee
          </Typography>

          {/* Success Message */}
          {status === "success" && (
            <Alert severity="success">Employee Added Successfully</Alert>
          )}

          {/* Error Message */}
          {status === "error" && (
            <Alert severity="error">Error adding employee</Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              name="name"
              value={employee.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Position"
              name="position"
              value={employee.position}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Salary"
              name="salary"
              type="number"
              value={employee.salary}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Department No (DNO)"
              name="dno"
              type="number"
              value={employee.dno}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                backgroundColor: "#4b6cb7",
                "&:hover": {
                  backgroundColor: "#182848"
                }
              }}
            >
              Add Employee
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default AddEmployee;