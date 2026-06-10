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
import LocalPostOfficeOutlinedIcon from "@mui/icons-material/LocalPostOfficeOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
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

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (v) => {
    if (!v) return "Email is required";
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(v))
      return "Enter a valid email";
    return "";
  };

  const validatePassword = (v) => {
    if (!v) return "Password is required";
    if (v.length < 6) return "Minimum 6 characters";
    return "";
  };

  const handleLogin = async () => {
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailError(eErr);
    setPasswordError(pErr);
    if (eErr || pErr) return;

    setLoading(true);
    setFormError("");

    await new Promise((r) => setTimeout(r, 600));

    const result = login(email, password);
    if (!result.success) {
      setFormError(result.error);
      setLoading(false);
      return;
    }

    const { user } = result;
    if (user.role === "admin") navigate("/products");
    else navigate("/shop");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: BRAND_DARK,
        display: "flex",
        position: "relative",
        flexDirection: { xs: "column", md: "row", lg: "row" },
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}></Box>

      {/* Left Panel — Branding */}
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
        {/* Logo */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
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
                fontSize: { xs: 20, sm: 24, md: 26 },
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
              md: 34,
              lg: 42,
              xl: 48,
            },
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.1,
            mb: 2,
            letterSpacing: -1,
          }}
        >
          Welcome
          <br />
          <Box component="span" sx={{ color: BRAND_GOLD }}>
            back.
          </Box>
        </Typography>

        <Typography
          sx={{
            fontSize: 15,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.8,
            maxWidth: 340,
            mb: 5,
          }}
        >
          Enter your email and password to log in
        </Typography>
      </Box>

      {/* Right Panel — Form */}
      <Box
        sx={{
          width: "100%",
          maxWidth: {
            xs: "100%",
            sm: 540,
            md: 500,
          },
          mx: "auto",
          minWidth: 0,
          boxSizing: "border-box",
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
            sm: 25,
            md: 6,
          },
          mt: { xs: 8, sm: 1 },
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
          sx={{
            alignItems: "center",
            mb: 5,
            display: { md: "none" },
            width: "100%",
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              bgcolor: BRAND_GOLD,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StorefrontRoundedIcon sx={{ color: BRAND_DARK, fontSize: 22 }} />
          </Box>
          <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>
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
          Log In
        </Typography>
        <Typography
          sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)", mb: 4 }}
        >
          Enter your email and password to log in
        </Typography>

        <Stack spacing={2.5}>
          {/* Email */}
          <TextField
            label="Email address"
            fullWidth
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(validateEmail(e.target.value));
              setFormError("");
            }}
            error={!!emailError}
            helperText={emailError}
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
              if (passwordError)
                setPasswordError(validatePassword(e.target.value));
              setFormError("");
            }}
            error={!!passwordError}
            helperText={passwordError}
            placeholder="Enter your password"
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

          {/* Login Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleLogin}
            disabled={loading}
            sx={{
              py: 1.6,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
              fontSize: 15,
              bgcolor: BRAND_GOLD,
              color: BRAND_DARK,
              "&:hover": { bgcolor: "#d4a538" },
              "&.Mui-disabled": {
                bgcolor: "rgba(232,184,75,0.3)",
                color: "rgba(0,0,0,0.4)",
              },
            }}
          >
            {loading ? "Logging in..." : "Log In"}
          </Button>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <Typography
              sx={{ fontSize: 11, color: "rgba(255,255,255,0.25)", px: 1 }}
            >
              OR
            </Typography>
          </Divider>

          {/* Register link */}
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
              Don't have an account?{" "}
              <Box
                component="span"
                onClick={() => navigate("/signup")}
                sx={{
                  color: BRAND_GOLD,
                  fontWeight: 700,
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Sign Up
              </Box>
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default LoginPage;
