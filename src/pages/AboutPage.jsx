import React from "react";
import { Box, Card, Grid, Stack, Typography } from "@mui/material";

import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import TrackChangesRoundedIcon from "@mui/icons-material/TrackChangesRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";

const BRAND_DARK = "#1a1a2e";
const BRAND_GOLD = "#e8b84b";

const stats = [
  { value: "500+", label: "Products" },
  { value: "10K+", label: "Customers" },
  { value: "98%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

const whyUs = [
  "Premium quality products",
  "Secure shopping experience",
  "Fast product discovery",
  "Customer-friendly interface",
  "Responsive across all devices",
  "Reliable customer support",
];

const contactItems = [
  {
    icon: <PlaceRoundedIcon sx={{ fontSize: 16 }} />,
    label: "Address",
    value: "Surat, Gujarat, India",
  },
  {
    icon: <EmailRoundedIcon sx={{ fontSize: 16 }} />,
    label: "Email",
    value: "krishnapatel1997@gmail.com",
  },
  {
    icon: <PhoneRoundedIcon sx={{ fontSize: 16 }} />,
    label: "Phone",
    value: "+91 99999 99999",
  },
  {
    icon: <LanguageRoundedIcon sx={{ fontSize: 16 }} />,
    label: "Website",
    value: "www.productstore.com",
  },
];

const cardSx = {
  p: { xs: 2.5, md: 3 },
  borderRadius: 3,
  border: "1px solid #ece9e1",
  boxShadow: "none",
};

const AboutPage = () => {
  return (
    <Box sx={{ bgcolor: "#F4F2EE", minHeight: "100vh" }}>
      {/* Hero */}
      <Box
        sx={{
          bgcolor: BRAND_DARK,
          textAlign: "center",
          py: { xs: 6, md: 9 },
          px: 2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            bgcolor: "rgba(232,184,75,0.07)",
            top: -70,
            right: -50,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            width: 150,
            height: 150,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.04)",
            bottom: -50,
            left: -30,
          }}
        />

        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            bgcolor: "rgba(232,184,75,0.15)",
            border: "0.5px solid rgba(232,184,75,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
          }}
        >
          <StorefrontRoundedIcon sx={{ fontSize: 24, color: BRAND_GOLD }} />
        </Box>

        <Typography
          sx={{
            fontSize: { xs: 26, md: 34 },
            fontWeight: 700,
            color: BRAND_GOLD,
            mb: 1.5,
          }}
        >
          About Product Store
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: 13, md: 15 },
            color: "#a0a0b8",
            lineHeight: 1.8,
            maxWidth: 560,
            mx: "auto",
          }}
        >
          Your trusted destination for quality products, modern shopping
          experiences and customer satisfaction.
        </Typography>
      </Box>

      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 5 },
          py: { xs: 3, md: 4 },
          maxWidth: 960,
          mx: "auto",
        }}
      >
        {/* Who We Are */}
        <Card sx={{ ...cardSx, mb: 3 }}>
          <Typography
            sx={{ fontSize: 16, fontWeight: 700, color: BRAND_DARK, mb: 1.5 }}
          >
            Who we are
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
              color: "text.secondary",
              lineHeight: 1.85,
              mb: 1.2,
            }}
          >
            Product Store is a modern e-commerce platform built using React,
            React Router and Material UI. Our goal is to provide customers with
            a smooth, fast and enjoyable online shopping experience.
          </Typography>
          <Typography
            sx={{ fontSize: 14, color: "text.secondary", lineHeight: 1.85 }}
          >
            We carefully curate products that combine quality, affordability and
            reliability — making it easy to discover daily essentials and
            premium items alike.
          </Typography>
        </Card>

        {/* Mission & Vision */}
        <Grid container spacing={2} mb={3}>
          {[
            {
              icon: <TrackChangesRoundedIcon sx={{ fontSize: 18 }} />,
              iconBg: "#faeeda",
              iconColor: "#854f0b",
              title: "Our mission",
              text: "To make online shopping simple, trustworthy and accessible for everyone while delivering exceptional customer satisfaction.",
            },
            {
              icon: <RocketLaunchRoundedIcon sx={{ fontSize: 18 }} />,
              iconBg: "#e1f5ee",
              iconColor: "#0f6e56",
              title: "Our vision",
              text: "To become a trusted digital marketplace known for quality products, seamless experiences and innovative solutions.",
            },
          ].map((item) => (
            <Grid key={item.title} size={{ xs: 12, md: 6 }}>
              <Card sx={{ ...cardSx, height: "100%" }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                  mb={1.2}
                >
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: item.iconBg,
                      color: item.iconColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    sx={{ fontSize: 15, fontWeight: 700, color: BRAND_DARK }}
                  >
                    {item.title}
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                    lineHeight: 1.8,
                  }}
                >
                  {item.text}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Stats */}
        <Grid container spacing={1.5} sx={{ mt: 9, mb: 3 }}>
          {stats.map((s) => (
            <Grid key={s.label} size={{ xs: 6, sm: 3 }}>
              <Card
                sx={{
                  ...cardSx,
                  textAlign: "center",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: BRAND_GOLD,
                    mb: 0.3,
                  }}
                >
                  {s.value}
                </Typography>
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                  {s.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Why Choose Us + Contact */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {/* Why Choose Us */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ ...cardSx, height: "100%" }}>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: BRAND_DARK,
                  mb: 1.5,
                }}
              >
                Why choose us
              </Typography>
              <Stack>
                {whyUs.map((item, i) => (
                  <Stack
                    key={i}
                    direction="row"
                    spacing={1.5}
                    sx={{
                      alignItems: "center",
                      py: 1.1,
                      borderBottom:
                        i < whyUs.length - 1 ? "1px solid #f0ede6" : "none",
                    }}
                  >
                    <CheckCircleOutlineRoundedIcon
                      sx={{ fontSize: 17, color: "#0f6e56", flexShrink: 0 }}
                    />
                    <Typography sx={{ fontSize: 13, color: BRAND_DARK }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Card>
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ ...cardSx, height: "100%" }}>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: BRAND_DARK,
                  mb: 1.5,
                }}
              >
                Contact information
              </Typography>
              <Stack>
                {contactItems.map((c, i) => (
                  <Stack
                    key={i}
                    direction="row"
                    spacing={1.5}
                    sx={{
                      alignItems: "center",
                      py: 1.2,
                      borderBottom:
                        i < contactItems.length - 1
                          ? "1px solid #f0ede6"
                          : "none",
                    }}
                  >
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        bgcolor: "#faeeda",
                        color: "#854f0b",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {c.icon}
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 10,
                          color: "#aaa",
                          textTransform: "uppercase",
                          letterSpacing: "0.7px",
                          mb: 0.2,
                        }}
                      >
                        {c.label}
                      </Typography>
                      <Typography sx={{ fontSize: 13, color: BRAND_DARK }}>
                        {c.value}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AboutPage;
