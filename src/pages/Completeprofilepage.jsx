import React, { useState } from "react";
import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import NotesRoundedIcon from "@mui/icons-material/NotesRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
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
    "& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
    "&:hover fieldset": { borderColor: "rgba(232,184,75,0.5)" },
    "&.Mui-focused fieldset": { borderColor: BRAND_GOLD },
    "& input": {
      color: "#fff",
      WebkitTextFillColor: "#fff",
      caretColor: "#fff",
    },
    "& textarea": { color: "#fff", WebkitTextFillColor: "#fff" },
    "& input:-webkit-autofill": {
      WebkitTextFillColor: "#fff !important",
      WebkitBoxShadow: "0 0 0 1000px rgba(255,255,255,0.05) inset !important",
    },
    "& .MuiInputAdornment-root svg": { color: "rgba(255,255,255,0.4)" },
    "& .MuiSelect-icon": { color: "rgba(255,255,255,0.4)" },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)" },
  "& .MuiInputLabel-root.Mui-focused": { color: BRAND_GOLD },
  "& .MuiFormHelperText-root": { color: "#ff7675" },
  "& input:-webkit-autofill": {
    WebkitTextFillColor: "#fff",
    WebkitBoxShadow: "0 0 0px 1000px rgba(255,255,255,0.05) inset",
    transition: "background-color 5000s ease-in-out 0s",
  },
};

const CompleteProfilePage = () => {
  const navigate = useNavigate();
  const { currentUser, updateProfile } = useAuth();

  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState("");
  const [bio, setBio] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const steps = ["Account Created", "Complete Profile", "Start Exploring"];

  const validate = () => {
    const e = {};
    if (!gender) e.gender = "Gender is required";
    if (!dob) {
      e.dob = "Date of birth is required";
    } else if (new Date(dob) > new Date()) {
      e.dob = "Date of birth cannot be in the future";
    }
    if (!phone.trim()) {
      e.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      e.phone = "Enter a valid 10-digit Indian mobile number";
    }
    if (!location.trim()) e.location = "Location is required";
    if (!pincode.trim()) {
      e.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(pincode)) {
      e.pincode = "Enter a valid 6-digit pincode";
    }
    if (!state.trim()) e.state = "State is required";
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    updateProfile({
      gender,
      dob,
      phone: phone.trim(),
      location: location.trim(),
      pincode: pincode.trim(),
      state: state.trim(),
      bio: bio.trim(),
    });
    if (currentUser?.role === "admin") navigate("/products");
    else navigate("/shop");
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: BRAND_DARK,
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        alignItems: "stretch",
      }}
    >
      {/* ── Left Panel (desktop only) ── */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          px: { lg: 5, xl: 8 },
          py: 6,
          position: "relative",
          minWidth: 0,
          maxWidth: 560,
        }}
      >
        {/* Decorative ring */}
        <Box
          sx={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            border: "1px solid rgba(232,184,75,0.07)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />

        {/* Logo */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", mb: 7 }}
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
              flexShrink: 0,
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
            fontSize: { lg: 40, xl: 48 },
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.15,
            mb: 2,
            letterSpacing: -1,
            wordBreak: "break-word",
          }}
        >
          Almost there,
          <br />
          <Box
            component="span"
            sx={{
              color: BRAND_GOLD,
              display: "inline-block",
              maxWidth: "100%",
              wordBreak: "break-word",
            }}
          >
            {currentUser?.name?.split(" ")[0]}!
          </Box>
        </Typography>

        <Typography
          sx={{
            fontSize: 15,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.9,
            maxWidth: 380,
            mb: 7,
          }}
        >
          Just a few more details to personalise your experience. This takes
          less than a minute.
        </Typography>

        {/* Progress Steps */}
        <Stack spacing={0}>
          {steps.map((step, i) => {
            const done = i === 0;
            const active = i === 1;
            return (
              <Box
                key={step}
                sx={{ display: "flex", alignItems: "stretch", gap: 2 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: 28,
                  }}
                >
                  <Box
                    sx={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: done
                        ? BRAND_GOLD
                        : active
                          ? "rgba(232,184,75,0.2)"
                          : "rgba(255,255,255,0.06)",
                      border: active ? `2px solid ${BRAND_GOLD}` : "none",
                    }}
                  >
                    {done ? (
                      <CheckCircleRoundedIcon
                        sx={{ fontSize: 16, color: BRAND_DARK }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: active
                            ? BRAND_GOLD
                            : "rgba(255,255,255,0.2)",
                        }}
                      />
                    )}
                  </Box>
                  {i < steps.length - 1 && (
                    <Box
                      sx={{
                        width: 2,
                        flex: 1,
                        minHeight: 28,
                        bgcolor:
                          i === 0 ? BRAND_GOLD : "rgba(255,255,255,0.08)",
                        my: 0.4,
                      }}
                    />
                  )}
                </Box>
                <Box sx={{ pb: i < steps.length - 1 ? 2.5 : 0, pt: 0.2 }}>
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: active ? 700 : done ? 600 : 400,
                      color: done
                        ? BRAND_GOLD
                        : active
                          ? "#fff"
                          : "rgba(255,255,255,0.25)",
                    }}
                  >
                    {step}
                  </Typography>
                  {active && (
                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.35)",
                        mt: 0.3,
                      }}
                    >
                      Fill in your contact & location details
                    </Typography>
                  )}
                </Box>
              </Box>
            );
          })}
        </Stack>
      </Box>

      {/* ── Right Form Panel ── */}
      <Box
        sx={{
          width: { xs: "100%", lg: "48%", xl: "42%" },
          minWidth: { lg: 460 },
          maxWidth: { lg: 680 },
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: { xs: "flex-start", lg: "center" },
          bgcolor: "rgba(255,255,255,0.03)",
          borderLeft: { lg: "1px solid rgba(255,255,255,0.06)" },
          px: { xs: 2.5, sm: 4, md: 5, lg: 5 },
          py: { xs: 4, md: 5 },
          overflowY: "auto",
          overflowX: "hidden",
          boxSizing: "border-box",
        }}
      >
        
        {/* Mobile logo */}
        <Stack
          direction="row"
          spacing={1.2}
          mb={3.5}
          sx={{
            display: { xs: "flex", lg: "none" },
            alignItems: "center",
          }}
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
              flexShrink: 0,
            }}
          >
            <StorefrontRoundedIcon sx={{ color: BRAND_DARK, fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>
            Product-Store
          </Typography>
        </Stack>

        {/* Greeting */}
        <Box mb={2.5}>
          <Typography
            sx={{
              fontSize: { xs: 22, sm: 26, md: 30 },
              fontWeight: 800,
              color: "#fff",
              mb: 0.5,
              lineHeight: 1.2,
            }}
          >
            Complete your profile
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              lineHeight: 2,
              mb: 2,
            }}
          >
            Hi{" "}
            <Box
              component="span"
              sx={{
                color: BRAND_GOLD,
                fontWeight: 700,
                wordBreak: "break-word",
                overflowWrap: "anywhere",
              }}
            >
              {currentUser?.name}
            </Box>{" "}
            — tell us a bit more about you
          </Typography>
        </Box>

        {/* Step indicator — mobile */}
        <Box
          sx={{
            display: { xs: "flex", lg: "none" },
            mb: 3,
            px: 2,
            py: 1.2,
            borderRadius: 2,
            bgcolor: "rgba(232,184,75,0.08)",
            border: "1px solid rgba(232,184,75,0.2)",
            alignItems: "center",
            gap: 1,
          }}
        >
          <CheckCircleRoundedIcon sx={{ fontSize: 14, color: BRAND_GOLD }} />
          <Typography sx={{ fontSize: 12, color: BRAND_GOLD, fontWeight: 600 }}>
            Step 2 of 3 — Profile Details
          </Typography>
        </Box>

        <Stack spacing={2.2} sx={{ width: "100%", maxWidth: 540, mx: "auto" }}>
          {/* Gender + DOB */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              select
              label="Gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              sx={inputSx}
              slotProps={{
                MenuProps: {
                  PaperProps: {
                    sx: {
                      bgcolor: "#1a1a2e",
                      color: "#fff",

                      "& .MuiMenuItem-root": {
                        color: "#fff",
                        backgroundColor: "#1a1a2e",
                      },

                      "& .MuiMenuItem-root:hover": {
                        backgroundColor: "rgba(232,184,75,0.15)",
                      },

                      "& .Mui-selected": {
                        backgroundColor: "rgba(232,184,75,0.25) !important",
                      },

                      "& .Mui-selected:hover": {
                        backgroundColor: "rgba(232,184,75,0.35) !important",
                      },
                    },
                  },
                },
              }}
            >
              <MenuItem value="">Select Gender</MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>

            <TextField
              label="Date of Birth"
              type="date"
              fullWidth
              value={dob}
              onChange={(e) => {
                setDob(e.target.value);
                setErrors((p) => ({ ...p, dob: "" }));
              }}
              error={!!errors.dob}
              helperText={errors.dob}
              sx={{
                ...inputSx,
                "& input[type='date']::-webkit-calendar-picker-indicator": {
                  filter: "invert(1) opacity(0.4)",
                  cursor: "pointer",
                },
              }}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Stack>

          {/* Phone */}
          <TextField
            label="Phone Number"
            fullWidth
            value={phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setPhone(value);
              setErrors((p) => ({ ...p, phone: "" }));
            }}
            error={!!errors.phone}
            helperText={errors.phone}
            placeholder="10-digit mobile number"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { maxLength: 10, inputMode: "numeric" },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LocalPhoneOutlinedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Location + Pincode */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Location"
              fullWidth
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setErrors((p) => ({ ...p, location: "" }));
              }}
              error={!!errors.location}
              helperText={errors.location}
              placeholder="e.g. Surat"
              sx={{ ...inputSx, flex: 1 }}
              slotProps={{
                inputLabel: { shrink: true },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationCityOutlinedIcon sx={{ fontSize: 18 }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              label="Pincode"
              value={pincode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setPincode(value);
                setErrors((p) => ({ ...p, pincode: "" }));
              }}
              error={!!errors.pincode}
              helperText={errors.pincode}
              sx={{
                ...inputSx,
                width: { xs: "100%", sm: 160 },
                flexShrink: 0,
              }}
              slotProps={{
                inputLabel: { shrink: true },
                htmlInput: { maxLength: 6, inputMode: "numeric" },
              }}
            />
          </Stack>

          {/* State */}
          <TextField
            label="State"
            fullWidth
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setErrors((p) => ({ ...p, state: "" }));
            }}
            error={!!errors.state}
            helperText={errors.state}
            placeholder="e.g. Gujarat"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <MapOutlinedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Bio */}
          <TextField
            label="Short Bio (optional)"
            fullWidth
            multiline
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us a little about yourself..."
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{ alignSelf: "flex-start", mt: 1.4 }}
                  >
                    <NotesRoundedIcon sx={{ fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Submit */}
          <Button
            fullWidth
            size="large"
            onClick={handleSave}
            disabled={loading}
            sx={{
              py: { xs: 1.6, md: 1.8 },
              mt: 0.5,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
              fontSize: { xs: 14, sm: 15, md: 16 },
              minHeight: 52,
              bgcolor: BRAND_GOLD,
              color: BRAND_DARK,
              "&:hover": { bgcolor: "#d4a538" },
              "&.Mui-disabled": {
                bgcolor: "rgba(232,184,75,0.3)",
                color: "rgba(0,0,0,0.4)",
              },
            }}
          >
            {loading ? "Saving..." : "Save & Continue →"}
          </Button>

          {/* Bottom safe-area spacer for mobile */}
          <Box sx={{ height: { xs: 16, lg: 0 } }} />
        </Stack>
      </Box>
    </Box>
  );
};

export default CompleteProfilePage;
