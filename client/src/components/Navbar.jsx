import { NavLink } from "react-router-dom";
import { AppBar, Box, Button, Stack, Toolbar, Typography } from "@mui/material";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          component={NavLink}
          to="/"
          sx={{ color: "text.primary", textDecoration: "none" }}
        >
          Pet Adoption
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <Button component={NavLink} to="/" color="inherit">
            Home
          </Button>
          {!isAuthenticated && (
            <>
              <Button component={NavLink} to="/login" color="inherit">
                Login
              </Button>
              <Button component={NavLink} to="/register" color="inherit">
                Register
              </Button>
            </>
          )}
          {isAuthenticated && user?.role !== "admin" && (
            <Button component={NavLink} to="/applications" color="inherit">
              My Applications
            </Button>
          )}
          {isAuthenticated && user?.role === "admin" && (
            <>
              <Button component={NavLink} to="/admin/pets" color="inherit">
                Manage Pets
              </Button>
              <Button component={NavLink} to="/admin/applications" color="inherit">
                Manage Applications
              </Button>
            </>
          )}
          {isAuthenticated && (
            <Box>
              <Button variant="outlined" color="primary" onClick={logout}>
                Logout
              </Button>
            </Box>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
