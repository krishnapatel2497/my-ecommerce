import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import LocalPostOfficeOutlinedIcon from "@mui/icons-material/LocalPostOfficeOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const BRAND_DARK = "#1a1a2e";
const BRAND_GOLD = "#e8b84b";

const inputSx = {
  width: "100%",

  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    bgcolor: "rgba(255,255,255,0.05)",
    color: "#fff",

    "& fieldset": {
      borderColor: "rgba(255,255,255,0.15)",
    },

    "&:hover fieldset": {
      borderColor: "rgba(232,184,75,0.5)",
    },

    "&.Mui-focused": {
      bgcolor: "rgba(255,255,255,0.05)",

      "& fieldset": {
        borderColor: BRAND_GOLD,
      },
    },

    "& input": {
      color: "#fff",
      backgroundColor: "transparent !important",
      WebkitTextFillColor: "#fff",
      caretColor: "#fff",
    },

    "& textarea": {
      color: "#fff",
      backgroundColor: "transparent !important",
      WebkitTextFillColor: "#fff",
    },

    "& input::selection": {
      backgroundColor: "rgba(232,184,75,0.25)",
      color: "#fff",
    },

    "& textarea::selection": {
      backgroundColor: "rgba(232,184,75,0.25)",
      color: "#fff",
    },

    "& input:-webkit-autofill": {
      WebkitTextFillColor: "#fff !important",
      WebkitBoxShadow: "0 0 0 1000px rgba(255,255,255,0.05) inset !important",
      transition: "background-color 9999s ease-in-out 0s",
      borderRadius: "inherit",
    },

    "& input:-webkit-autofill:hover": {
      WebkitTextFillColor: "#fff !important",
      WebkitBoxShadow: "0 0 0 1000px rgba(255,255,255,0.05) inset !important",
    },

    "& input:-webkit-autofill:focus": {
      WebkitTextFillColor: "#fff !important",
      WebkitBoxShadow: "0 0 0 1000px rgba(255,255,255,0.05) inset !important",
    },

    "& .MuiInputAdornment-root svg": {
      color: "rgba(255,255,255,0.4)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "rgba(255,255,255,0.5)",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: BRAND_GOLD,
  },

  "& .MuiFormHelperText-root": {
    color: "#ff7675",
  },
};

const SignupPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    else if (name.trim().length < 3) e.name = "Minimum 3 characters";

    if (!email) e.email = "Email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email))
      e.email = "Enter a valid email";

    if (!password) e.password = "Password is required";
    else if (password.length < 8) e.password = "Minimum 8 characters";
    else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)
    )
      e.password = "Must contain upper, lower, number & special char";

    if (!confirmPassword) e.confirmPassword = "Please confirm your password";
    else if (confirmPassword !== password)
      e.confirmPassword = "Passwords do not match";

    return e;
  };

  const handleRegister = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    setFormError("");

    await new Promise((r) => setTimeout(r, 700));

    const result = register(name.trim(), email, password, role);
    if (!result.success) {
      setFormError(result.error);
      setLoading(false);
      return;
    }
    navigate("/complete-profile");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: BRAND_DARK,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      {/*<Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}></Box>*/}

      {/* Left Branding Panel */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          px: { lg: 6, xl: 8 },
          py: 6,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", mb: 6 }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2.5,
              bgcolor: BRAND_GOLD,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StorefrontRoundedIcon sx={{ color: BRAND_DARK, fontSize: 26 }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 22,
                fontWeight: 800,
                color: "#fff",
                lineHeight: 1,
              }}
            >
              Product-Store
            </Typography>
            <Typography
              sx={{
                fontSize: 10,
                color: "rgba(255,255,255,0.4)",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Management System
            </Typography>
          </Box>
        </Stack>

        <Typography
          sx={{
            fontSize: {
              md: 32,
              lg: 40,
              xl: 46,
            },
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.1,
            mb: 2,
            letterSpacing: -1,
          }}
        >
          Create your
          <br />
          <Box component="span" sx={{ color: BRAND_GOLD }}>
            account.
          </Box>
        </Typography>

        <Typography
          sx={{
            fontSize: 15,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.8,
            maxWidth: 400,
            mb: 6,
          }}
        >
          Create an account to explore products, shop seamlessly, or manage your
          store.
        </Typography>

        {/* Role preview cards */}
        <Stack spacing={2}>
          {[
            {
              icon: <AdminPanelSettingsRoundedIcon sx={{ fontSize: 18 }} />,
              title: "Admin",
              desc: "Full access to manage products, analytics & settings",
              color: BRAND_GOLD,
            },
            {
              icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 18 }} />,
              title: "Customer",
              desc: "Browse, discover & shop from our collection",
              color: "#74b9ff",
            },
          ].map((item) => (
            <Stack
              key={item.title}
              direction="row"
              spacing={2}
              sx={{ alignItems: "center" }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 2,
                  flexShrink: 0,
                  bgcolor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: item.color,
                  minHeight: 58,
                }}
              >
                {item.icon}
              </Box>
              <Box>
                <Typography
                  sx={{ fontSize: 13, fontWeight: 700, color: item.color }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Right Form Panel */}
      <Box
        sx={{
          width: "100%",
          maxWidth: {
            xs: "100%",
            sm: 540,
            md: 460,
          },
          mx: "auto",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          bgcolor: "rgba(255,255,255,0.03)",
          borderLeft: { md: "1px solid rgba(255,255,255,0.06)" },
          px: {
            xs: 2.5,
            sm: 4,
            md: 5,
          },
          py: {
            xs: 4,
            sm: 5,
            md: 4,
          },
          position: "relative",
          zIndex: 1,
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* Mobile logo */}
        <Stack
          direction="row"
          spacing={1.2}
          sx={{ alignItems: "center", mb: 4, display: { md: "none" } }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2,
              bgcolor: BRAND_GOLD,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StorefrontRoundedIcon sx={{ color: BRAND_DARK, fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>
            Product-Store
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontSize: {
              xs: 22,
              sm: 24,
              md: 26,
            },
            fontWeight: 800,
            color: "#fff",
            mb: 0.5,
          }}
        >
          Sign Up
        </Typography>
        <Typography
          sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)", mb: 3 }}
        >
          Create your account to get started
        </Typography>

        {/* Role selector */}
        <Box mb={3}>
          <Typography
            sx={{
              fontSize: 11,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: 1.5,
              textTransform: "uppercase",
              mb: 1.5,
            }}
          >
            Account type
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ mb: 4 }}
          >
            {[
              {
                value: "customer",
                label: "Customer",
                icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 16 }} />,
              },
              {
                value: "admin",
                label: "Admin",
                icon: <AdminPanelSettingsRoundedIcon sx={{ fontSize: 16 }} />,
              },
            ].map((r) => (
              <Box
                key={r.value}
                onClick={() => setRole(r.value)}
                sx={{
                  flex: 1,
                  py: 1.5,
                  px: 2,
                  borderRadius: 2,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  justifyContent: "center",
                  border: "1.5px solid",
                  borderColor:
                    role === r.value ? BRAND_GOLD : "rgba(255,255,255,0.1)",
                  bgcolor:
                    role === r.value
                      ? "rgba(232,184,75,0.1)"
                      : "rgba(255,255,255,0.03)",
                  color:
                    role === r.value ? BRAND_GOLD : "rgba(255,255,255,0.4)",
                  transition: "all 0.2s",
                  "&:hover": { borderColor: "rgba(232,184,75,0.4)" },
                }}
              >
                {r.icon}
                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                  {r.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Stack spacing={2}>
          {/* Name */}
          <TextField
            label="Full Name"
            fullWidth
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            error={!!errors.name}
            helperText={errors.name}
            placeholder="Enter name here"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Email */}
          <TextField
            label="Email address"
            fullWidth
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: "" }));
              setFormError("");
            }}
            error={!!errors.email}
            helperText={errors.email}
            placeholder="you@example.com"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LocalPostOfficeOutlinedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Password */}
          <TextField
            label="Password"
            fullWidth
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({ ...prev, password: "" }));
            }}
            error={!!errors.password}
            helperText={errors.password}
            placeholder="Min 8 chars, upper, lower, number, special"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      {showPassword ? (
                        <VisibilityOff sx={{ fontSize: 18 }} />
                      ) : (
                        <Visibility sx={{ fontSize: 18 }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Confirm Password */}
          <TextField
            label="Confirm Password"
            fullWidth
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setErrors((prev) => ({ ...prev, confirmPassword: "" }));
            }}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
            placeholder="Re-enter your password"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirm(!showConfirm)}
                      edge="end"
                      sx={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      {showConfirm ? (
                        <VisibilityOff sx={{ fontSize: 18 }} />
                      ) : (
                        <Visibility sx={{ fontSize: 18 }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Form error */}
          {formError && (
            <Box
              sx={{
                bgcolor: "rgba(255,118,118,0.1)",
                border: "1px solid rgba(255,118,118,0.3)",
                borderRadius: 2,
                px: 2,
                py: 1.2,
              }}
            >
              <Typography sx={{ fontSize: 13, color: "#ff7675" }}>
                {formError}
              </Typography>
            </Box>
          )}

          {/* Submit */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleRegister}
            disabled={loading}
            sx={{
              py: {
                xs: 1.4,
                sm: 1.6,
              },
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
              fontSize: {
                xs: 14,
                sm: 15,
              },
              bgcolor: BRAND_GOLD,
              color: BRAND_DARK,
              "&:hover": { bgcolor: "#d4a538" },
              "&.Mui-disabled": {
                bgcolor: "rgba(232,184,75,0.3)",
                color: "rgba(0,0,0,0.4)",
              },
            }}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </Button>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <Typography
              sx={{ fontSize: 11, color: "rgba(255,255,255,0.25)", px: 1 }}
            >
              OR
            </Typography>
          </Divider>

          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
              Already have an account?{" "}
              <Box
                component="span"
                onClick={() => navigate("/login")}
                sx={{
                  color: BRAND_GOLD,
                  fontWeight: 700,
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Log In
              </Box>
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default SignupPage;
