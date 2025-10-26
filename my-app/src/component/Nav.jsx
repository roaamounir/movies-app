import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useSelector } from "react-redux";

const Nav = () => {
  const favCount = useSelector((state) => state.favourites.items.length);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { title: "Movies", path: "/movies" },
    { title: `Favourites (${favCount})`, path: "/favourites" },
    { title: "Register", path: "/register" },
    { title: "Profile", path: "/profile" },
  ];

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#fff",
    fontSize: "18px",
    marginRight: "20px",
  };

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#012626" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: "800", letterSpacing: "1px", color: "#04BFAD" }}
          >
            MyMovies
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            </>
          ) : (
            <Box>
              {navLinks.map((link) => (
                <Button
                  key={link.path}
                  component={NavLink}
                  to={link.path}
                  sx={linkStyle}
                  color="inherit"
                >
                  {link.title}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            bgcolor: "#012626",
            color: "#fff",
            width: 250,
            p: 2,
          },
        }}
      >
        <Box sx={{ width: "100%" }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={link.path}
                  sx={{
                    borderRadius: 1,
                    mb: 1,
                    "&.active": {
                      bgcolor: "#04BFAD",
                      color: "#012626",
                      fontWeight: "bold",
                    },
                    "&:hover": {
                      bgcolor: "#04BFAD",
                      color: "#012626",
                    },
                  }}
                >
                  <ListItemText
                    primary={link.title}
                    primaryTypographyProps={{
                      fontSize: "18px",
                      fontWeight: "500",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Nav;
