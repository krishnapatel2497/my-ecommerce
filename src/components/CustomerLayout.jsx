import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";

import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

const BRAND_DARK = "#1a1a2e";
const BRAND_GOLD = "#e8b84b";

const NAV_LINKS = [
  {
    label: "Shop",
    path: "/shop",
    icon: <StorefrontRoundedIcon sx={{ fontSize: 18 }} />,
  },
  {
    label: "About Us",
    path: "/shop/about",
    icon: <InfoOutlinedIcon sx={{ fontSize: 18 }} />,
  },
];

const CustomerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  // Redux cart — replaces CartContext
  const totalItems = useSelector((state) =>
    state.cart.cartItems.reduce((sum, item) => sum + item.quantity, 0),
  );

  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const isActive = (path) =>
    path === "/shop"
      ? location.pathname === "/shop"
      : location.pathname.startsWith(path);

  const handleLogout = () => {
    logout();
    navigate("/login");
    handleMenuClose();
    setDrawerOpen(false);
  };

  const initials =
    currentUser?.name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";

  /* ─────────────────── Mobile Drawer ─────────────────── */
  const MobileDrawer = (
    <Drawer
      anchor="left"
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      slotProps={{
        paper: {
          sx: {
            width: 270,
            bgcolor: BRAND_DARK,
            color: "#fff",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          py: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.5,
              bgcolor: BRAND_GOLD,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StorefrontRoundedIcon sx={{ color: BRAND_DARK, fontSize: 18 }} />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>
            Product-Store
          </Typography>
        </Stack>
        <IconButton
          onClick={() => setDrawerOpen(false)}
          sx={{ color: "rgba(255,255,255,0.5)", p: 0.5 }}
        >
          <CloseRoundedIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>

      {/* User Info */}
      <Box
        sx={{
          px: 2.5,
          py: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Avatar
          sx={{
            width: 42,
            height: 42,
            bgcolor: BRAND_GOLD,
            color: BRAND_DARK,
            fontWeight: 800,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          {initials}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 14,
              color: "#fff",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {currentUser?.name}
          </Typography>
          <Typography sx={{ fontSize: 11, color: BRAND_GOLD, fontWeight: 600 }}>
            {currentUser?.role === "admin" ? "Administrator" : "Customer"}
          </Typography>
        </Box>
      </Box>

      {/* Nav */}
      <Box sx={{ px: 1.5, pt: 1.5, flex: 1 }}>
        <Typography
          sx={{
            fontSize: 10,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            px: 1,
            mb: 1,
          }}
        >
          Navigation
        </Typography>
        <List dense disablePadding>
          {[
            ...NAV_LINKS,
            {
              label: "Cart",
              path: "/shop/cart",
              icon: <ShoppingCartRoundedIcon sx={{ fontSize: 18 }} />,
            },
          ].map((link) => (
            <ListItem key={link.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  navigate(link.path);
                  setDrawerOpen(false);
                }}
                sx={{
                  borderRadius: 2,
                  px: 1.5,
                  py: 1,
                  bgcolor: isActive(link.path)
                    ? "rgba(232,184,75,0.15)"
                    : "transparent",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 34,
                    color: isActive(link.path)
                      ? BRAND_GOLD
                      : "rgba(255,255,255,0.5)",
                  }}
                >
                  {link.label === "Cart" ? (
                    <Badge
                      badgeContent={totalItems}
                      sx={{
                        "& .MuiBadge-badge": {
                          bgcolor: BRAND_GOLD,
                          color: BRAND_DARK,
                          fontSize: 9,
                          fontWeight: 700,
                          minWidth: 15,
                          height: 15,
                        },
                      }}
                    >
                      {link.icon}
                    </Badge>
                  ) : (
                    link.icon
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={link.label}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: 14,
                        fontWeight: isActive(link.path) ? 700 : 500,
                        color: isActive(link.path)
                          ? BRAND_GOLD
                          : "rgba(255,255,255,0.8)",
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.07)", my: 1.5 }} />

        <Typography
          sx={{
            fontSize: 10,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            px: 1,
            mb: 1,
          }}
        >
          Account
        </Typography>

        <List dense disablePadding>
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => {
                navigate("/shop/profile");
                setDrawerOpen(false);
              }}
              sx={{
                borderRadius: 2,
                px: 1.5,
                py: 1,
                bgcolor: isActive("/shop/profile")
                  ? "rgba(232,184,75,0.15)"
                  : "transparent",
                "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 34,
                  color: isActive("/shop/profile")
                    ? BRAND_GOLD
                    : "rgba(255,255,255,0.5)",
                }}
              >
                <PersonRoundedIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText
                primary="My Profile"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 14,
                      fontWeight: isActive("/shop/profile") ? 700 : 500,
                      color: isActive("/shop/profile")
                        ? BRAND_GOLD
                        : "rgba(255,255,255,0.8)",
                    },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          {currentUser?.role === "admin" && (
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  navigate("/products");
                  setDrawerOpen(false);
                }}
                sx={{
                  borderRadius: 2,
                  px: 1.5,
                  py: 1,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
                }}
              >
                <ListItemIcon
                  sx={{ minWidth: 34, color: "rgba(232,184,75,0.7)" }}
                >
                  <AdminPanelSettingsRoundedIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                <ListItemText
                  primary="Switch to Admin"
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: 14,
                        fontWeight: 500,
                        color: "rgba(232,184,75,0.8)",
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          )}

          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                borderRadius: 2,
                px: 1.5,
                py: 1,
                "&:hover": { bgcolor: "rgba(192,57,43,0.12)" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 34, color: "#e57373" }}>
                <LogoutIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText
                primary="Logout"
                slotProps={{
                  primary: {
                    sx: { fontSize: 14, fontWeight: 600, color: "#e57373" },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Box
        sx={{ px: 2.5, py: 2, borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
          © {new Date().getFullYear()} Product-Store
        </Typography>
      </Box>
    </Drawer>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F2EE",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {MobileDrawer}

      {/* ── Sticky Navbar ── */}
      <Box
        component="header"
        sx={{
          bgcolor: "#fff",
          borderBottom: `1.5px solid ${BRAND_DARK}`,
          px: { xs: 1.5, sm: 2.5, md: 5 },
          height: { xs: 60, md: 68 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 200,
        }}
      >
        {/* Left: Hamburger (mobile) + Brand */}
        <Stack
          direction="row"
          spacing={{ xs: 0.5, sm: 1.2 }}
          sx={{ alignItems: "center" }}
        >
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: BRAND_DARK,
              p: 0.8,
              borderRadius: 1.5,
              "&:hover": { bgcolor: "#F4F2EE" },
            }}
          >
            <MenuRoundedIcon sx={{ fontSize: 22 }} />
          </IconButton>

          <Stack
            direction="row"
            spacing={1.2}
            onClick={() => navigate("/shop")}
            sx={{ cursor: "pointer", userSelect: "none", alignItems: "center" }}
          >
            <Box
              sx={{
                width: { xs: 34, md: 38 },
                height: { xs: 34, md: 38 },
                borderRadius: 2,
                bgcolor: BRAND_DARK,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <StorefrontRoundedIcon
                sx={{ color: BRAND_GOLD, fontSize: { xs: 18, md: 20 } }}
              />
            </Box>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography
                sx={{
                  fontSize: { sm: 15, md: 18 },
                  fontWeight: 700,
                  color: BRAND_DARK,
                  lineHeight: 1.1,
                  letterSpacing: "-0.3px",
                }}
              >
                Product-Store
              </Typography>
              <Typography
                sx={{
                  fontSize: 9,
                  color: "#9a9a9a",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Online Shop
              </Typography>
            </Box>
          </Stack>
        </Stack>

        {/* Right */}
        <Stack
          direction="row"
          spacing={{ xs: 0.5, sm: 1, md: 2 }}
          sx={{ alignItems: "center" }}
        >
          {/* Desktop nav links */}
          {NAV_LINKS.map((link) => (
            <Box
              key={link.path}
              onClick={() => navigate(link.path)}
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: isActive(link.path) ? BRAND_GOLD : BRAND_DARK,
                cursor: "pointer",
                px: 1.4,
                py: 0.7,
                borderRadius: 1.5,
                bgcolor: isActive(link.path) ? BRAND_DARK : "transparent",
                transition: "all 0.15s",
                userSelect: "none",
                display: { xs: "none", md: "block" },
                "&:hover": { color: BRAND_GOLD, bgcolor: BRAND_DARK },
              }}
            >
              {link.label}
            </Box>
          ))}

          {/* Cart — always visible */}
          <IconButton
            onClick={() => navigate("/shop/cart")}
            aria-label="Cart"
            sx={{
              width: { xs: 34, md: 37 },
              height: { xs: 34, md: 37 },
              borderRadius: 2,
              border: "1.5px solid",
              borderColor: isActive("/shop/cart") ? BRAND_DARK : "#e0ddd8",
              bgcolor: isActive("/shop/cart") ? BRAND_DARK : "transparent",
              color: isActive("/shop/cart") ? BRAND_GOLD : BRAND_DARK,
              transition: "all 0.15s",
              "&:hover": {
                bgcolor: BRAND_DARK,
                color: BRAND_GOLD,
                borderColor: BRAND_DARK,
              },
            }}
          >
            <Badge
              badgeContent={totalItems}
              sx={{
                "& .MuiBadge-badge": {
                  bgcolor: BRAND_GOLD,
                  color: BRAND_DARK,
                  fontSize: 9,
                  fontWeight: 700,
                  minWidth: 16,
                  height: 16,
                  top: -2,
                  right: -2,
                },
              }}
            >
              <ShoppingCartRoundedIcon sx={{ fontSize: { xs: 17, md: 18 } }} />
            </Badge>
          </IconButton>

          {/* Avatar + Dropdown */}
          <Stack
            direction="row"
            spacing={0.4}
            onClick={handleMenuOpen}
            sx={{ cursor: "pointer", userSelect: "none", alignItems: "center" }}
          >
            <Avatar
              sx={{
                width: { xs: 32, md: 36 },
                height: { xs: 32, md: 36 },
                bgcolor: BRAND_DARK,
                color: BRAND_GOLD,
                fontWeight: 700,
                fontSize: { xs: 12, md: 13 },
              }}
            >
              {initials}
            </Avatar>
            <KeyboardArrowDownRoundedIcon
              sx={{
                fontSize: 17,
                color: BRAND_DARK,
                display: { xs: "none", sm: "block" },
                transition: "transform 0.2s",
                transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </Stack>

          <Menu
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1.2,
                  minWidth: 200,
                  borderRadius: 2.5,
                  border: "1px solid #ece9e1",
                  boxShadow: "0 8px 28px rgba(0,0,0,0.1)",
                  overflow: "hidden",
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5, bgcolor: "#faf9f6" }}>
              <Typography
                sx={{ fontSize: 13, fontWeight: 700, color: BRAND_DARK }}
              >
                {currentUser?.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: "#9a9a9a",
                  mt: 0.2,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {currentUser?.email}
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "#ece9e1" }} />

            <MenuItem
              onClick={() => {
                navigate("/shop/profile");
                handleMenuClose();
              }}
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: BRAND_DARK,
                py: 1.2,
                px: 2,
                "&:hover": { bgcolor: "#faf9f6" },
              }}
            >
              <ListItemIcon>
                <PersonRoundedIcon sx={{ fontSize: 17, color: "#854f0b" }} />
              </ListItemIcon>
              My Profile
            </MenuItem>

            {currentUser?.role === "admin" && (
              <MenuItem
                onClick={() => {
                  navigate("/products");
                  handleMenuClose();
                }}
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_DARK,
                  py: 1.2,
                  px: 2,
                  "&:hover": { bgcolor: "#faf9f6" },
                }}
              >
                <ListItemIcon>
                  <AdminPanelSettingsRoundedIcon
                    sx={{ fontSize: 17, color: "#854f0b" }}
                  />
                </ListItemIcon>
                Switch to Admin
              </MenuItem>
            )}

            <Divider sx={{ borderColor: "#ece9e1" }} />

            <MenuItem
              onClick={handleLogout}
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#c0392b",
                py: 1.2,
                px: 2,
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

      {/* ── Page Content ── */}
      <Box sx={{ flex: 1 }}>
        <Outlet />
      </Box>

      {/* ── Footer ── */}
      <Box
        component="footer"
        sx={{
          bgcolor: BRAND_DARK,
          py: { xs: 2.5, md: 3 },
          px: { xs: 2, sm: 3, md: 5 },
          mt: 4,
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 1.5, sm: 0 },
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: 1.5,
              bgcolor: "rgba(232,184,75,0.15)",
              border: "0.5px solid rgba(232,184,75,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StorefrontRoundedIcon sx={{ fontSize: 15, color: BRAND_GOLD }} />
          </Box>
          <Typography
            sx={{
              fontSize: { xs: 14, md: 15 },
              fontWeight: 700,
              color: BRAND_GOLD,
              letterSpacing: "-0.2px",
            }}
          >
            Product-Store
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={2.5}
          sx={{ display: { xs: "none", sm: "flex" } }}
        >
          {NAV_LINKS.map((link) => (
            <Typography
              key={link.path}
              onClick={() => navigate(link.path)}
              sx={{
                fontSize: 12,
                color: "rgba(255,255,255,0.35)",
                cursor: "pointer",
                "&:hover": { color: BRAND_GOLD },
                transition: "color 0.15s",
              }}
            >
              {link.label}
            </Typography>
          ))}
        </Stack>

        <Typography
          sx={{
            fontSize: 11,
            color: "#6a7a9b",
            textAlign: { xs: "left", sm: "right" },
          }}
        >
          © {new Date().getFullYear()} {currentUser?.name || "Product Store"} ·
          All rights reserved
        </Typography>
      </Box>
    </Box>
  );
};

export default CustomerLayout;
