import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  TextField,
  Button,
  Box,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import AddIcon from "@mui/icons-material/Add";
import logo from "../../assets/logo.jpg"; // Adjust the path to your logo image
const TopNav = () => {
  return (
    <AppBar position="sticky" color="primary">
      <Toolbar sx={{ display: "flex", alignItems: "center" }}>
        {/* LEFT: Logo */}
        <Box
          component="img"
          src={logo}
          alt="TrackerApp Logo"
          sx={{
            height: 40, // control logo size here
            cursor: "pointer",
          }}
        />
        {/* CENTER: Search + New */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mx: "auto", // <-- THIS centers the whole group
          }}
        >
          <TextField
            variant="outlined"
            placeholder="Search..."
            size="small"
            sx={{
              width: 300,
              input: {
                color: "white",
              },
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.5)",
                },
                "&:hover fieldset": {
                  borderColor: "white",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "white",
                },
              },
              "& .MuiInputBase-input::placeholder": {
                color: "white",
                opacity: 0.7,
              },
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              backgroundColor: "white",
              color: "#1A3263",
              textTransform: "none",
              fontWeight: 600,

              "&:hover": {
                backgroundColor: "#E3F2FD",
              },
            }}
          >
            New
          </Button>
        </Box>

        {/* RIGHT: Account */}
        <IconButton color="inherit">
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default TopNav;
