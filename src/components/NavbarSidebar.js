import * as React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  CssBaseline
} from "@mui/material";

const drawerWidth = 200;

function NavbarSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear data if needed
    localStorage.removeItem("token");

    // redirect to login
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* 🔵 NAVBAR */}
      <AppBar
        position="fixed"
        sx={{ zIndex: 1201, backgroundColor: "#4b6cb7" }}
      >
        <Toolbar>
          <Typography variant="h6">
            EMS Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 🟢 SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#182848",
            color: "#fff",
          },
        }}
      >
        <Toolbar />

        <List>

          {/* Dashboard */}
          <ListItem button component={Link} to="/dashboard">
            <ListItemText primary="Dashboard" />
          </ListItem>

          {/* Add Employee */}
          <ListItem button component={Link} to="/dashboard/add">
            <ListItemText primary="Add Employee" />
          </ListItem>

          {/* View Employees */}
          <ListItem button component={Link} to="/dashboard/view">
            <ListItemText primary="View Employees" />
          </ListItem>

          {/* Logout */}
          <ListItem button onClick={handleLogout}>
            <ListItemText primary="Logout" />
          </ListItem>

        </List>
      </Drawer>

      {/* 🟡 MAIN CONTENT */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />

        {/* ✅ THIS IS VERY IMPORTANT */}
        <Outlet />
        
      </Box>
    </Box>
  );
}

export default NavbarSidebar;