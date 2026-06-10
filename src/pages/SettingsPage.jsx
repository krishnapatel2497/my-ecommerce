import React, { useState, useEffect } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Snackbar,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useAuth } from "../context/AuthContext";

// ─── Shared styles ───────────────────────────────────────────────────────────

const sectionSx = {
  bgcolor: "#fff",
  borderRadius: 3,
  border: "1.5px solid #e8e6e0",
  p: { xs: 2, sm: 2.5, md: 3 },
  mb: 2.5,
};

const sectionTitleSx = {
  fontFamily: "'Playfair Display', serif",
  fontSize: { xs: 15, sm: 17 },
  fontWeight: 700,
  color: "#1a1a2e",
  mb: 0.4,
};

const sectionSubSx = {
  fontSize: 12,
  color: "#9a9a9a",
  mb: 2.5,
  lineHeight: 1.6,
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: 14,
    "& fieldset": { borderColor: "#e0ddd8", borderWidth: "1.5px" },
    "&:hover fieldset": { borderColor: "#1a1a2e" },
    "&.Mui-focused fieldset": { borderColor: "#1a1a2e" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1a1a2e" },
  "& .MuiFormHelperText-root": { color: "#e53935", fontSize: 11 },
};

const saveBtnSx = {
  borderRadius: 2,
  textTransform: "none",
  fontWeight: 600,
  fontSize: "0.85rem",
  bgcolor: "#1a1a2e",
  color: "#e8b84b",
  "&:hover": { bgcolor: "#2a2a4e" },
  px: { xs: 2.5, sm: 3 },
};

// ─── Section header ──────────────────────────────────────────────────────────

const SectionHeader = ({ icon, iconBg, iconColor, title, subtitle }) => (
  <>
    <Stack direction="row" spacing={1.5} mb={0.5} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 2,
          bgcolor: iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {React.cloneElement(icon, { sx: { fontSize: 18, color: iconColor } })}
      </Box>
      <Typography sx={sectionTitleSx}>{title}</Typography>
    </Stack>
    <Typography sx={sectionSubSx}>{subtitle}</Typography>
  </>
);

// ─── Read-only info pill ──────────────────────────────────────────────────────

const InfoPill = ({ icon, label, value }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      bgcolor: "#faf9f6",
      border: "1px solid #ece9e1",
      borderRadius: 2,
      px: { xs: 1.5, sm: 2 },
      py: 1.2,
    }}
  >
    <Box
      sx={{
        width: 30,
        height: 30,
        borderRadius: 1.5,
        bgcolor: "rgba(26,26,46,0.07)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: "#1a1a2e",
      }}
    >
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.8px",
          textTransform: "uppercase",
          color: "#bbb",
          mb: 0.1,
        }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: 12, sm: 13 },
          fontWeight: 600,
          color: "#1a1a2e",
          wordBreak: "break-word",
        }}
      >
        {value || "—"}
      </Typography>
    </Box>
  </Box>
);

// ─── Toggle row ──────────────────────────────────────────────────────────────

const ToggleRow = ({ label, sub, checked, onChange, divider }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      py: 1.2,
      gap: 2,
      borderBottom: divider ? "0.5px solid #f0ede8" : "none",
    }}
  >
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 11, color: "#9a9a9a", mt: 0.2 }}>
        {sub}
      </Typography>
    </Box>
    <Switch
      checked={checked}
      onChange={onChange}
      sx={{
        flexShrink: 0,
        "& .MuiSwitch-switchBase.Mui-checked": { color: "#1a1a2e" },
        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
          bgcolor: "#1a1a2e",
        },
      }}
    />
  </Box>
);

// ─── Main component ───────────────────────────────────────────────────────────

const SettingsPage = () => {
  const { currentUser, updateProfile } = useAuth();

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const showToast = (msg, sev = "success") =>
    setToast({ open: true, message: msg, severity: sev });

  // ── Profile state — seeded from currentUser ──
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState(currentUser?.profile?.phone || "");
  const [gender, setGender] = useState(currentUser?.profile?.gender || "");
  const [dob, setDob] = useState(currentUser?.profile?.dob || "");
  const [location, setLocation] = useState(
    currentUser?.profile?.location || "",
  );
  const [pincode, setPincode] = useState(currentUser?.profile?.pincode || "");
  const [stateName, setStateName] = useState(currentUser?.profile?.state || "");
  const [bio, setBio] = useState(currentUser?.profile?.bio || "");
  const [editMode, setEditMode] = useState(false);

  // Re-seed if currentUser loads asynchronously
  useEffect(() => {
    setName(currentUser?.name || "");
    setEmail(currentUser?.email || "");
    setPhone(currentUser?.profile?.phone || "");
    setGender(currentUser?.profile?.gender || "");
    setDob(currentUser?.profile?.dob || "");
    setLocation(currentUser?.profile?.location || "");
    setPincode(currentUser?.profile?.pincode || "");
    setStateName(currentUser?.profile?.state || "");
    setBio(currentUser?.profile?.bio || "");
  }, [currentUser]);

  const profileComplete = true;

  const initials =
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";

  // ── Theme ──
  const [darkMode, setDarkMode] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  // ── Notifications ──
  const [notifs, setNotifs] = useState({
    onAdd: true,
    onDelete: true,
    onUpdate: false,
    emailSummary: false,
  });

  // ── API ──
  const [apiUrl, setApiUrl] = useState(
    "https://react-trainee-api.onrender.com",
  );

  // ── Save handlers ──
  const handleSaveProfile = () => {
    updateProfile({
      phone,
      gender,
      dob,
      location,
      pincode,
      state: stateName,
      bio,
    });

    setEditMode(false);
    showToast("Profile saved successfully!");
  };

  const handleSaveTheme = () => showToast("Theme preferences saved!");
  const handleSaveNotifs = () => showToast("Notification settings saved!");
  const handleSaveApi = () => {
    if (!apiUrl.startsWith("http")) {
      showToast("Please enter a valid URL.", "error");
      return;
    }
    showToast("API URL updated!");
  };

  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2, md: 3.5 },
        maxWidth: 780,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Page title */}
      <Box sx={{ mb: { xs: 2.5, md: 3 } }}>
        <Typography
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: { xs: 22, sm: 26 },
            fontWeight: 700,
            color: "#1a1a2e",
          }}
        >
          Settings
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#9a9a9a", mt: 0.3 }}>
          Manage your account and dashboard preferences
        </Typography>
      </Box>

      {/* ── Profile Section ── */}
      <Box sx={sectionSx}>
        <SectionHeader
          icon={<PersonRoundedIcon />}
          iconBg="#e8f0fe"
          iconColor="#185FA5"
          title="Profile"
          subtitle="Your personal information shown across the dashboard."
        />

        {/* Avatar + name */}
        <Stack
          direction="row"
          spacing={2}
          mb={2.5}
          sx={{ alignItems: "center" }}
        >
          <Avatar
            sx={{
              width: { xs: 42, sm: 48 },
              height: { xs: 42, sm: 48 },
              bgcolor: "#1a1a2e",
              color: "#e8b84b",
              fontWeight: 700,
              fontSize: { xs: 15, sm: 18 },
              flexShrink: 0,
            }}
          >
            {initials}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: { xs: 14, sm: 15 },
                fontWeight: 700,
                color: "#1a1a2e",
                wordBreak: "break-word",
              }}
            >
              {name || "—"}
            </Typography>
            <Typography
              sx={{ fontSize: 12, color: "#e8b84b", fontWeight: 600 }}
            >
              {currentUser?.role
                ? currentUser.role.charAt(0).toUpperCase() +
                  currentUser.role.slice(1)
                : "—"}
            </Typography>
          </Box>
        </Stack>

        {/* Read-only fields: name + email */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 1.5,
            mb: 2.5,
          }}
        >
          <InfoPill
            icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
            label="Full Name"
            value={name}
          />
          <InfoPill
            icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
            label="Email"
            value={email}
          />
        </Box>

        {/* Editable profile fields — only show if profile was filled */}
        {profileComplete ? (
          <>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  color: "#bbb",
                }}
              >
                Profile Details
              </Typography>

              <Button
                size="small"
                variant="outlined"
                onClick={() => setEditMode(!editMode)}
                sx={{
                  textTransform: "none",
                  borderColor: "#1a1a2e",
                  color: "#1a1a2e",
                  borderRadius: 2,
                }}
              >
                {editMode ? "Cancel" : "Edit Profile"}
              </Button>
            </Box>

            {/* Read-only pills for all profile data */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
                mb: 2.5,
              }}
            >
              {gender && (
                <InfoPill
                  icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
                  label="Gender"
                  value={gender || "—"}
                />
              )}
              {dob && (
                <InfoPill
                  icon={<CalendarTodayOutlinedIcon sx={{ fontSize: 15 }} />}
                  label="Date of Birth"
                  value={dob}
                />
              )}
              {phone &&
                (editMode ? (
                  <TextField
                    label="Phone Number"
                    size="small"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    sx={inputSx}
                    fullWidth
                  />
                ) : (
                  <InfoPill
                    icon={<LocalPhoneOutlinedIcon sx={{ fontSize: 15 }} />}
                    label="Phone"
                    value={phone || "—"}
                  />
                ))}
              {location &&
                (editMode ? (
                  <TextField
                    label="Location"
                    size="small"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    sx={inputSx}
                    fullWidth
                  />
                ) : (
                  <InfoPill
                    icon={<LocationCityOutlinedIcon sx={{ fontSize: 15 }} />}
                    label="Location"
                    value={location || "—"}
                  />
                ))}
              {pincode &&
                (editMode ? (
                  <TextField
                    label="Pincode"
                    size="small"
                    value={pincode}
                    onChange={(e) =>
                      setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    sx={inputSx}
                    fullWidth
                  />
                ) : (
                  <InfoPill
                    icon={<LocationCityOutlinedIcon sx={{ fontSize: 15 }} />}
                    label="Pincode"
                    value={pincode || "—"}
                  />
                ))}
              {stateName &&
                (editMode ? (
                  <TextField
                    label="State"
                    size="small"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    sx={inputSx}
                    fullWidth
                  />
                ) : (
                  <InfoPill
                    icon={<MapOutlinedIcon sx={{ fontSize: 15 }} />}
                    label="State"
                    value={stateName || "—"}
                  />
                ))}
            </Box>

            {/* Bio */}
            {editMode ? (
              <TextField
                label="Bio"
                multiline
                rows={3}
                fullWidth
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                sx={{ ...inputSx, mb: 2.5 }}
              />
            ) : (
              bio && (
                <Box
                  sx={{
                    bgcolor: "#faf9f6",
                    border: "1px solid #ece9e1",
                    borderRadius: 2,
                    px: 2,
                    py: 1.5,
                    mb: 2.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                      color: "#bbb",
                      mb: 0.5,
                    }}
                  >
                    Bio
                  </Typography>
                  <Typography sx={{ fontSize: 13 }}>{bio}</Typography>
                </Box>
              )
            )}
          </>
        ) : (
          /* Profile not yet filled — friendly prompt */
          <Box
            sx={{
              bgcolor: "rgba(232,184,75,0.07)",
              border: "1px dashed rgba(232,184,75,0.4)",
              borderRadius: 2,
              px: 2,
              py: 2,
              mb: 2.5,
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: 13, color: "#9a9a9a" }}>
              No profile details found.
            </Typography>
          </Box>
        )}

        {editMode && (
          <Button
            variant="contained"
            startIcon={<SaveRoundedIcon sx={{ fontSize: 15 }} />}
            onClick={handleSaveProfile}
            sx={saveBtnSx}
            size="small"
          >
            Save Profile
          </Button>
        )}
      </Box>

      {/* ── Notifications ── */}
      <Box sx={sectionSx}>
        <SectionHeader
          icon={<ApiRoundedIcon />}
          iconBg="#faeeda"
          iconColor="#854F0B"
          title="Order Summary"
          subtitle="Overview of your order activity."
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3,1fr)",
            },
            gap: 2,
          }}
        >
          <InfoPill
            icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
            label="Total Orders"
            value="25"
          />

          <InfoPill
            icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
            label="Completed"
            value="20"
          />

          <InfoPill
            icon={<BadgeOutlinedIcon sx={{ fontSize: 15 }} />}
            label="Pending"
            value="5"
          />
        </Box>
      </Box>

      {/* Bottom spacer for mobile */}
      <Box sx={{ height: { xs: 20, md: 8 } }} />

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ borderRadius: 2 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SettingsPage;
