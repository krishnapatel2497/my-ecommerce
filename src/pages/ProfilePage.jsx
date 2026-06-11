import React, { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import NotesRoundedIcon from "@mui/icons-material/NotesRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useAuth } from "../context/AuthContext";

const BRAND_DARK = "#1a1a2e";
const BRAND_GOLD = "#e8b84b";

// Reusable read-only field row
const InfoRow = ({ icon, label, value }) => (
  <Box
    sx={{
      bgcolor: "#faf9f6",
      border: "1px solid #ece9e1",
      borderRadius: 2.5,
      px: 2,
      py: 1.5,
      display: "flex",
      alignItems: "center",
      gap: 2,
    }}
  >
    <Box
      sx={{
        width: 34,
        height: 34,
        borderRadius: 2,
        bgcolor: "rgba(232,184,75,0.12)",
        color: "#854f0b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.8px",
          textTransform: "uppercase",
          color: "#bbb",
          mb: 0.2,
        }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: 14,
          fontWeight: 600,
          color: BRAND_DARK,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {value || "—"}
      </Typography>
    </Box>
  </Box>
);

// Edit-mode text field style
const editInputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: 14,
    "& fieldset": { borderColor: "#ece9e1" },
    "&:hover fieldset": { borderColor: BRAND_GOLD },
    "&.Mui-focused fieldset": { borderColor: BRAND_GOLD },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#854f0b" },
  "& .MuiFormHelperText-root": { color: "#e53935" },
};

const ProfilePage = () => {
  const { currentUser, updateProfile } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Edit form state — pre-filled from saved profile
  const [phone, setPhone] = useState(currentUser?.profile?.phone || "");
  const [city, setCity] = useState(currentUser?.profile?.city || "");
  const [state, setState] = useState(currentUser?.profile?.state || "");
  const [bio, setBio] = useState(currentUser?.profile?.bio || "");
  const [errors, setErrors] = useState({});

  const isAdmin = currentUser?.role === "admin";

  const initials =
    currentUser?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";

  const memberSince = currentUser?.id
    ? new Date(currentUser.id).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "—";

  const location =
    currentUser?.profile?.city && currentUser?.profile?.state
      ? `${currentUser.profile.city}, ${currentUser.profile.state}`
      : "—";

  const validate = () => {
    const e = {};
    if (!phone.trim()) e.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(phone.trim()))
      e.phone = "Enter a valid 10-digit Indian mobile number";
    if (!city.trim()) e.city = "City is required";
    if (!state.trim()) e.state = "State is required";
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    updateProfile({
      phone: phone.trim(),
      city: city.trim(),
      state: state.trim(),
      bio: bio.trim(),
    });
    setSaving(false);
    setEditMode(false);
  };

  const handleCancelEdit = () => {
    // Reset to saved values
    setPhone(currentUser?.profile?.phone || "");
    setCity(currentUser?.profile?.city || "");
    setState(currentUser?.profile?.state || "");
    setBio(currentUser?.profile?.bio || "");
    setErrors({});
    setEditMode(false);
  };

  return (
    <Box sx={{ bgcolor: "#F4F2EE", minHeight: "100vh" }}>
      {/* Hero Banner */}
      <Box
        sx={{
          bgcolor: BRAND_DARK,
          textAlign: "center",
          py: { xs: 5, md: 7 },
          px: 2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: "1px solid rgba(232,184,75,0.07)",
            top: -90,
            right: -60,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            width: 150,
            height: 150,
            borderRadius: "50%",
            bgcolor: "rgba(232,184,75,0.04)",
            bottom: -55,
            left: -30,
          }}
        />

        <Avatar
          sx={{
            width: { xs: 76, md: 94 },
            height: { xs: 76, md: 94 },
            mx: "auto",
            mb: 2,
            bgcolor: BRAND_GOLD,
            color: BRAND_DARK,
            fontSize: { xs: 24, md: 30 },
            fontWeight: 800,
            border: "3px solid rgba(255,255,255,0.12)",
            boxShadow: "0 0 0 6px rgba(232,184,75,0.12)",
          }}
        >
          {initials}
        </Avatar>

        <Typography
          sx={{
            fontSize: { xs: 20, md: 26 },
            fontWeight: 800,
            color: "#fff",
            mb: 0.5,
          }}
        >
          {currentUser?.name}
        </Typography>
        <Typography
          sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)", mb: 2 }}
        >
          {currentUser?.email}
        </Typography>

        <Chip
          icon={
            isAdmin ? (
              <AdminPanelSettingsRoundedIcon
                sx={{
                  fontSize: "14px !important",
                  color: `${BRAND_GOLD} !important`,
                }}
              />
            ) : (
              <EmojiEventsRoundedIcon
                sx={{
                  fontSize: "14px !important",
                  color: `${BRAND_GOLD} !important`,
                }}
              />
            )
          }
          label={isAdmin ? "Admin" : "Customer"}
          size="small"
          sx={{
            bgcolor: "rgba(232,184,75,0.15)",
            border: "0.5px solid rgba(232,184,75,0.3)",
            color: BRAND_GOLD,
            fontWeight: 700,
            fontSize: 12,
            borderRadius: "20px",
            px: 0.5,
          }}
        />
      </Box>

      {/* Content */}
      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 5 },
          py: { xs: 3, md: 4 },
          maxWidth: 700,
          mx: "auto",
        }}
      >
        {/* ── VIEW MODE ── */}
        {!editMode && (
          <>
            {/* Account Info (read-only — from signup) */}
            <Card
              sx={{
                borderRadius: 3,
                p: { xs: 2.5, md: 3 },
                border: "1px solid #ece9e1",
                boxShadow: "none",
                mb: 2.5,
              }}
            >
              <Typography
                sx={{ fontSize: 15, fontWeight: 700, color: BRAND_DARK, mb: 2 }}
              >
                Account Information
              </Typography>
              <Stack spacing={1.5}>
                <InfoRow
                  icon={<BadgeOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Full Name"
                  value={currentUser?.name}
                />
                <InfoRow
                  icon={<EmailOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Email Address"
                  value={currentUser?.email}
                />
                <InfoRow
                  icon={
                    isAdmin ? (
                      <AdminPanelSettingsRoundedIcon sx={{ fontSize: 16 }} />
                    ) : (
                      <ShoppingBagOutlinedIcon sx={{ fontSize: 16 }} />
                    )
                  }
                  label="Account Role"
                  value={
                    currentUser?.role
                      ? currentUser.role.charAt(0).toUpperCase() +
                        currentUser.role.slice(1)
                      : "—"
                  }
                />
                <InfoRow
                  icon={<CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Member Since"
                  value={memberSince}
                />
              </Stack>
            </Card>

            {/* Profile Info (editable) */}
            <Card
              sx={{
                borderRadius: 3,
                p: { xs: 2.5, md: 3 },
                border: "1px solid #ece9e1",
                boxShadow: "none",
                mb: 2.5,
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1.5, sm: 0 }}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "stretch", sm: "center" },
                  mb: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: 14, sm: 15 },
                    fontWeight: 700,
                    color: BRAND_DARK,
                  }}
                >
                  Profile Details
                </Typography>

                <Button
                  startIcon={<EditRoundedIcon sx={{ fontSize: 15 }} />}
                  onClick={() => setEditMode(true)}
                  size="small"
                  sx={{
                    alignSelf: { xs: "flex-start", sm: "auto" },
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: { xs: 12, sm: 13 },
                    color: "#854f0b",
                    bgcolor: "rgba(232,184,75,0.1)",
                    borderRadius: 2,
                    px: 1.8,
                    minWidth: { xs: 120, sm: "auto" },
                    "&:hover": {
                      bgcolor: "rgba(232,184,75,0.2)",
                    },
                  }}
                >
                  Edit
                </Button>
              </Stack>
              <Stack spacing={1.5}>
                <InfoRow
                  icon={<LocalPhoneOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Phone Number"
                  value={currentUser?.profile?.phone}
                />
                <InfoRow
                  icon={<LocationCityOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Location"
                  value={location}
                />
                {currentUser?.profile?.bio && (
                  <Box
                    sx={{
                      bgcolor: "#faf9f6",
                      border: "1px solid #ece9e1",
                      borderRadius: 2.5,
                      px: 2,
                      py: 1.5,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.8px",
                        textTransform: "uppercase",
                        color: "#bbb",
                        mb: 0.5,
                      }}
                    >
                      Bio
                    </Typography>
                    <Typography
                      sx={{ fontSize: 14, color: BRAND_DARK, lineHeight: 1.7 }}
                    >
                      {currentUser.profile.bio}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Card>

            {/* Role Banner */}
            <Card
              sx={{
                bgcolor: BRAND_DARK,
                borderRadius: 3,
                p: { xs: 2.5, md: 3 },
                boxShadow: "none",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                {isAdmin ? (
                  <AdminPanelSettingsRoundedIcon
                    sx={{ fontSize: 22, color: BRAND_GOLD }}
                  />
                ) : (
                  <EmojiEventsRoundedIcon
                    sx={{ fontSize: 22, color: BRAND_GOLD }}
                  />
                )}
                <Typography
                  sx={{ fontSize: 15, fontWeight: 700, color: BRAND_GOLD }}
                >
                  {isAdmin ? "Admin Account" : "Customer Account"}
                </Typography>
              </Stack>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.8,
                }}
              >
                {isAdmin
                  ? "You have full access to manage products, view analytics, and configure store settings."
                  : "You can browse the store, add items to your wishlist, and place orders seamlessly."}
              </Typography>
            </Card>
          </>
        )}

        {/* ── EDIT MODE ── */}
        {editMode && (
          <Card
            sx={{
              borderRadius: 3,
              p: { xs: 2.5, md: 3 },
              border: "1px solid #ece9e1",
              boxShadow: "none",
            }}
          >
            <Stack
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
              mb={0.5}
            >
              <Typography
                sx={{ fontSize: 15, fontWeight: 700, color: BRAND_DARK }}
              >
                Edit Profile Details
              </Typography>
              <IconButton
                onClick={handleCancelEdit}
                size="small"
                sx={{
                  color: "#aaa",
                  "&:hover": { color: "#c0392b", bgcolor: "#fff5f5" },
                  borderRadius: 1.5,
                }}
              >
                <CloseRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Stack>

            <Typography sx={{ fontSize: 12, color: "#bbb", mb: 3 }}>
              Name and email cannot be changed. Update your contact and location
              info below.
            </Typography>

            {/* Read-only name + email summary */}
            <Box
              sx={{
                bgcolor: "#faf9f6",
                border: "1px solid #ece9e1",
                borderRadius: 2,
                px: 2,
                py: 1.5,
                mb: 3,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: BRAND_DARK,
                  color: BRAND_GOLD,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {initials}
              </Avatar>
              <Box>
                <Typography
                  sx={{ fontSize: 14, fontWeight: 700, color: BRAND_DARK }}
                >
                  {currentUser?.name}
                </Typography>
                <Typography sx={{ fontSize: 12, color: "#aaa" }}>
                  {currentUser?.email}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 3, borderColor: "#f0ede6" }} />

            <Stack spacing={2.2}>
              <TextField
                label="Phone Number"
                fullWidth
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((p) => ({ ...p, phone: "" }));
                }}
                error={!!errors.phone}
                helperText={errors.phone}
                placeholder="10-digit mobile number"
                sx={editInputSx}
                slotProps={{
                  inputLabel: { shrink: true },
                  htmlInput: {
                    maxLength: 10,
                  },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocalPhoneOutlinedIcon
                          sx={{ fontSize: 17, color: "#bbb" }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="City"
                  fullWidth
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setErrors((p) => ({ ...p, city: "" }));
                  }}
                  error={!!errors.city}
                  helperText={errors.city}
                  placeholder="e.g. Surat"
                  sx={editInputSx}
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationCityOutlinedIcon
                            sx={{ fontSize: 17, color: "#bbb" }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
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
                  sx={editInputSx}
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <MapOutlinedIcon
                            sx={{ fontSize: 17, color: "#bbb" }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Stack>

              <TextField
                label="Short Bio (optional)"
                fullWidth
                multiline
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us a little about yourself..."
                sx={editInputSx}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{ alignSelf: "flex-start", mt: 1.4 }}
                      >
                        <NotesRoundedIcon
                          sx={{ fontSize: 17, color: "#bbb" }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                <Button
                  onClick={handleCancelEdit}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#888",
                    borderRadius: 2,
                    px: 2.5,
                    "&:hover": { bgcolor: "#f5f5f5" },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  startIcon={<SaveRoundedIcon sx={{ fontSize: 16 }} />}
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: 14,
                    bgcolor: BRAND_DARK,
                    color: BRAND_GOLD,
                    borderRadius: 2,
                    px: 3,
                    "&:hover": { bgcolor: "#2a2a45" },
                    "&.Mui-disabled": {
                      bgcolor: "rgba(0,0,0,0.1)",
                      color: "rgba(0,0,0,0.3)",
                    },
                  }}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </Stack>
            </Stack>
          </Card>
        )}
      </Box>
    </Box>
  );
};

export default ProfilePage;
