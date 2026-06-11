import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Drawer,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import LocalMallRoundedIcon from "@mui/icons-material/LocalMallRounded";
import LogoutIcon from "@mui/icons-material/Logout";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useAuth } from "../context/AuthContext";

const NAV = [
  {
    label: "Products",
    path: "/products",
    icon: <GridViewRoundedIcon sx={{ fontSize: 18 }} />,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: <BarChartRoundedIcon sx={{ fontSize: 18 }} />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <SettingsRoundedIcon sx={{ fontSize: 18 }} />,
  },
];

const SidebarContent = ({ user, onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    onNavigate?.();
  };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", height: "100%", p: 2 }}
    >
      <Typography
        sx={{
          fontSize: 11,
          color: "#A0A0A0",
          textTransform: "uppercase",
          letterSpacing: 2,
          mb: 2,
          mt: 1,
          px: 1,
        }}
      >
        Menu
      </Typography>

      {NAV.map((item) => {
        const active = location.pathname.startsWith(item.path);
        return (
          <Box
            key={item.path}
            onClick={() => handleNav(item.path)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              px: 2,
              py: 1.4,
              mb: 1,
              borderRadius: 3,
              cursor: "pointer",
              bgcolor: active ? "#17172C" : "transparent",
              color: active ? "#fff" : "#5D6470",
              transition: ".2s",
              "&:hover": { bgcolor: active ? "#17172C" : "#F5F5F5" },
            }}
          >
            <Box
              sx={{ color: active ? "#E6B450" : "#707070", display: "flex" }}
            >
              {item.icon}
            </Box>
            <Typography sx={{ fontSize: 15, fontWeight: active ? 600 : 500 }}>
              {item.label}
            </Typography>
          </Box>
        );
      })}

      <Box sx={{ flex: 1 }} />

      <Box
        sx={{
          mb: 2,
          p: 1.5,
          borderRadius: 3,
          bgcolor: "#F7F5F2",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "#17172C",
            color: "#E6B450",
            fontWeight: 700,
            fontSize: "15px",
            flexShrink: 0,
          }}
        >
          {user?.name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "?"}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontWeight: 600,
              color: "#17172C",
              fontSize: 14,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {user?.name}
          </Typography>
          <Typography sx={{ color: "#E6B450", fontSize: 12, fontWeight: 600 }}>
            {user?.role}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

const SIDEBAR_WIDTH = 240;

const Layout = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  // Desktop: sidebar collapse toggle
  const [sidebarOpen, setSidebarOpen] = useState(true);
  // Mobile: drawer toggle
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setAnchorEl(null);
  };

  const initials =
    currentUser?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F2EE",
        p: { xs: 0, sm: 1, md: 2 },
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          minHeight: { xs: "100vh", sm: "calc(100vh - 16px)" },
          bgcolor: "#fff",
          borderRadius: { xs: 0, sm: 4 },
          overflow: "hidden",
          border: { xs: "none", sm: "1px solid #E8E6E0" },
          boxShadow: "0 10px 35px rgba(0,0,0,0.04)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ── HEADER ── */}
        <Box
          sx={{
            minHeight: 64,
            px: { xs: 1.5, sm: 2, md: 3 },
            borderBottom: "1px solid #E8E6E0",
            bgcolor: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            flexShrink: 0,
          }}
        >
          {/* Left: hamburger (mobile) + logo toggle (desktop) + brand */}
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", minWidth: 0 }}
          >
            {/* Mobile hamburger */}
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: "#17172C",
                p: 0.8,
              }}
            >
              <MenuRoundedIcon />
            </IconButton>

            {/* Desktop sidebar toggle */}
            <Box
              onClick={() => setSidebarOpen(!sidebarOpen)}
              sx={{
                display: { xs: "none", md: "flex" },
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: "#17172C",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                flexShrink: 0,
                "&:hover": { opacity: 0.9 },
              }}
            >
              <LocalMallRoundedIcon sx={{ color: "#E6B450" }} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#17172C",
                  fontSize: { xs: 16, sm: 18, md: 20 },
                  whiteSpace: "nowrap",
                }}
              >
                Product-Store
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: 8, sm: 10 },
                  letterSpacing: { xs: 0.5, sm: 2 },
                  textTransform: "uppercase",
                  color: "#9A9A9A",
                  display: { xs: "none", sm: "block" },
                }}
              >
                Management Dashboard
              </Typography>
            </Box>
          </Stack>

          {/* Right: user info + menu */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            <Box
              sx={{ textAlign: "right", display: { xs: "none", md: "block" } }}
            >
              <Typography
                sx={{ fontWeight: 600, color: "#17172C", fontSize: 14 }}
              >
                {currentUser?.name}
              </Typography>
              <Typography
                sx={{ color: "#E6B450", fontSize: 12, fontWeight: 600 }}
              >
                {currentUser?.role}
              </Typography>
            </Box>

            <Button
              onClick={(e) => setAnchorEl(e.currentTarget)}
              endIcon={
                <KeyboardArrowDownRoundedIcon
                  sx={{ display: { xs: "none", sm: "block" } }}
                />
              }
              sx={{
                color: "#17172C",
                textTransform: "none",
                minWidth: 0,
                p: 0.5,
              }}
            >
              <Avatar
                sx={{
                  fontSize: "15px",
                  bgcolor: "#17172C",
                  color: "#E6B450",
                  width: 36,
                  height: 36,
                }}
              >
                {initials}
              </Avatar>
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              sx={{ mt: 1.2 }}
            >
              <MenuItem
                onClick={() => {
                  navigate("/settings");
                  setAnchorEl(null);
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  fontSize: 13,
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#F4F2EE" },
                }}
              >
                <ListItemIcon>
                  <Avatar
                    sx={{
                      width: 20,
                      height: 20,
                      fontSize: 10,
                      bgcolor: "#17172C",
                      color: "#E6B450",
                    }}
                  >
                    {initials}
                  </Avatar>
                </ListItemIcon>
                My Profile
              </MenuItem>
              <MenuItem
                onClick={() => {
                  navigate("/shop");
                  setAnchorEl(null);
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  fontSize: 13,
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#F4F2EE" },
                }}
              >
                <ListItemIcon>
                  <StorefrontRoundedIcon
                    sx={{ fontSize: 17, color: "#854f0b" }}
                  />
                </ListItemIcon>
                Go To Store
              </MenuItem>
              <MenuItem
                onClick={handleLogout}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#c0392b",
                  "&:hover": { bgcolor: "#fff5f5" },
                }}
              >
                <ListItemIcon>
                  <LogoutIcon sx={{ fontSize: 17, color: "#c0392b" }} />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Box>

        {/* ── BODY ── */}
        <Box
          sx={{ flex: 1, display: "flex", minHeight: 0, overflow: "hidden" }}
        >
          {/* Desktop Sidebar */}
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              width: sidebarOpen ? SIDEBAR_WIDTH : 0,
              transition: "width 0.3s ease",
              overflow: "hidden",
              borderRight: sidebarOpen ? "1px solid #E8E6E0" : "none",
              flexShrink: 0,
            }}
          >
            <SidebarContent user={currentUser} />
          </Box>

          {/* Mobile Drawer */}
          <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            sx={{
              display: { xs: "block", md: "none" },
              "& .MuiDrawer-paper": {
                width: 240,
                bgcolor: "#fff",
                boxSizing: "border-box",
              },
            }}
          >
            {/* Drawer header */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 2,
                py: 1.5,
                borderBottom: "1px solid #E8E6E0",
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: "#17172C",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <LocalMallRoundedIcon
                    sx={{ color: "#E6B450", fontSize: 18 }}
                  />
                </Box>
                <Typography
                  sx={{ fontWeight: 700, color: "#17172C", fontSize: 15 }}
                >
                  Product-Store
                </Typography>
              </Stack>
              <IconButton
                size="small"
                onClick={() => setDrawerOpen(false)}
                sx={{ color: "#aaa" }}
              >
                <CloseRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
            <SidebarContent
              user={currentUser}
              onNavigate={() => setDrawerOpen(false)}
            />
          </Drawer>

          {/* Main Content */}
          <Box
            sx={{
              flex: 1,
              bgcolor: "#FAF9F7",
              overflowY: "auto",
              overflowX: "hidden",
              p: { xs: 1.5, sm: 2, md: 4 },
              minWidth: 0,
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
