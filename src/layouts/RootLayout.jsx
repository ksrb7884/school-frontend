import { AppBar, Toolbar, Button, Container } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  color: "white",
  borderBottom: isActive ? "2px solid yellow" : "none",
  borderRadius: 0,
});

const RootLayout = () => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Button component={NavLink} to="/" sx={linkStyle}>
            Home
          </Button>

          <Button component={NavLink} to="/admin" sx={linkStyle}>
            Admin
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Outlet />
      </Container>
    </>
  );
};

export default RootLayout;
