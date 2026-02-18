import React from "react";
import { AppBar, Toolbar, IconButton, TextField, Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import AddIcon from "@mui/icons-material/Add";

const TopNav = () => {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="app icon">
          {/* Replace with your app icon */}
          <img
            src="/path/to/app-icon.png"
            alt="App Icon"
            style={{ height: "40px" }}
          />
        </IconButton>
        <TextField
          variant="outlined"
          placeholder="Search..."
          size="small"
          style={{ flexGrow: 1, margin: "0 16px" }}
        />
        <Button variant="contained" color="primary" startIcon={<AddIcon />}>
          New
        </Button>
        <IconButton color="inherit">
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default TopNav;
