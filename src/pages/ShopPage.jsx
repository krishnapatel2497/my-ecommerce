import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";

import { useProducts } from "../hooks/useProducts";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80";

const FILTERS = [
  {
    label: "All",
    key: "all",
    icon: <GridViewRoundedIcon sx={{ fontSize: 14 }} />,
  },
  {
    label: "New Arrivals",
    key: "new",
    icon: <AutoAwesomeRoundedIcon sx={{ fontSize: 14 }} />,
  },
  {
    label: "Top Rated",
    key: "top",
    icon: <StarRoundedIcon sx={{ fontSize: 14 }} />,
  },
];

const ShopPage = () => {
  const navigate = useNavigate();
  //const [products, setProducts] = useState([]);
  //const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [imgErrors, setImgErrors] = useState({});

  {
    /*useEffect(() => {
    getProducts()
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);*/
  }
  const { data, isLoading, error } = useProducts();

  const products = data?.products || [];

  let filtered = products;

  if (activeFilter === "new")
    filtered = products.filter((p) => p.product_data?.is_new);

  if (activeFilter === "top")
    filtered = products.filter((p) => Number(p.product_data?.rating) >= 4.5);

  if (search)
    filtered = filtered.filter((p) =>
      p.product_name?.toLowerCase().includes(search.toLowerCase()),
    );

  if (error) {
    return <Typography color="error">Failed to load products.</Typography>;
  }

  return (
    <Box sx={{ px: { xs: 2, md: 5 }, py: 4 }}>
      {/* Hero */}
      <Box
        sx={{
          bgcolor: "#1a1a2e",
          borderRadius: 4,
          px: { xs: 3, md: 5 },
          py: { xs: 4, md: 5 },
          mb: 4,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          justifyContent: "space-between",
          gap: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontSize: { xs: 28, md: 38 },
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              mb: 1,
            }}
          >
            Discover Our{" "}
            <Box component="span" sx={{ color: "#e8b84b" }}>
              Collection
            </Box>
          </Typography>
          <Typography sx={{ fontSize: 14, color: "#6a7a9b", maxWidth: 400 }}>
            Browse our curated selection of premium products. Quality
            guaranteed.
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          {[
            { label: products.length, sub: "Products" },
            {
              label: products.filter((p) => p.product_data?.is_new).length,
              sub: "New Arrivals",
            },
          ].map((s) => (
            <Box
              key={s.sub}
              sx={{
                bgcolor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 3,
                px: 3,
                py: 1.5,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#e8b84b",
                  lineHeight: 1,
                }}
              >
                {s.label}
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#6a7a9b", mt: 0.3 }}>
                {s.sub}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Filter chips */}
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <Box
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.6,
                px: 1.5,
                py: 0.7,
                borderRadius: 5,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                border: "1.5px solid",
                borderColor: activeFilter === f.key ? "#1a1a2e" : "#e0ddd8",
                bgcolor: activeFilter === f.key ? "#1a1a2e" : "#fff",
                color: activeFilter === f.key ? "#e8b84b" : "#5a5a6a",
                transition: "all 0.15s",
                "&:hover": { borderColor: "#1a1a2e" },
              }}
            >
              {f.icon}
              {f.label}
            </Box>
          ))}
        </Stack>

        {/* Search */}
        <TextField
          size="small"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            width: { xs: "100%", sm: 240 },
            bgcolor: "#fff",
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              "& fieldset": { borderColor: "#e0ddd8", borderWidth: "1.5px" },
              "&:hover fieldset": { borderColor: "#1a1a2e" },
              "&.Mui-focused fieldset": { borderColor: "#1a1a2e" },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ fontSize: 18, color: "#b0aaa0" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      {/* Result count */}
      <Typography sx={{ fontSize: 13, color: "#9a9a9a", mb: 2.5 }}>
        {isLoading
          ? "Loading..."
          : `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`}
      </Typography>

      {/* Product Grid */}
      {isLoading ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {[...Array(8)].map((_, i) => (
            <Box key={i}>
              <Skeleton
                variant="rectangular"
                height={220}
                sx={{ borderRadius: 3 }}
              />
              <Skeleton height={28} sx={{ mt: 1 }} />
              <Skeleton height={20} width="60%" />
            </Box>
          ))}
        </Box>
      ) : filtered.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 10 }}>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#1a1a2e",
              mb: 1,
            }}
          >
            No products found
          </Typography>
          <Typography sx={{ fontSize: 13, color: "#9a9a9a" }}>
            Try a different search or filter.
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {filtered.map((product, i) => {
            const price = product.product_data?.prize;
            const rating = product.product_data?.rating;
            const isNew = product.product_data?.is_new;
            const description = product.product_data?.descrption;

            return (
              <Box
                key={product._id || i}
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 3,
                  border: "1.5px solid #e8e6e0",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 32px rgba(26,26,46,0.1)",
                  },
                }}
              >
                {/* Image */}
                <Box
                  sx={{ position: "relative", height: 220, overflow: "hidden" }}
                >
                  <img
                    src={
                      imgErrors[product._id] || !product.product_image
                        ? FALLBACK_IMAGE
                        : product.product_image
                    }
                    alt={product.product_name}
                    onError={() =>
                      setImgErrors((e) => ({ ...e, [product._id]: true }))
                    }
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s",
                      display: "block",
                    }}
                  />
                  {isNew && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        bgcolor: "#1a1a2e",
                        color: "#e8b84b",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "1.5px",
                        px: 1.2,
                        py: 0.5,
                        borderRadius: 1.5,
                        textTransform: "uppercase",
                      }}
                    >
                      New
                    </Box>
                  )}
                </Box>

                {/* Body */}
                <Box
                  sx={{
                    p: 2,
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      color: "#1a1a2e",
                      mb: 0.5,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {product.product_name || "Unnamed Product"}
                  </Typography>

                  {description && (
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: "#9a9a9a",
                        lineHeight: 1.5,
                        mb: 1.5,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: 34,
                      }}
                    >
                      {description}
                    </Typography>
                  )}

                  {/* Price + Rating */}
                  <Stack
                    direction="row"
                    mb={1.5}
                    mt="auto"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        color: "#1a1a2e",
                      }}
                    >
                      ₹{Number(price).toLocaleString("en-IN")}
                    </Typography>
                    {rating && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.4,
                          bgcolor: "#fef3d6",
                          color: "#b07800",
                          fontSize: "12px",
                          fontWeight: 600,
                          px: 1,
                          py: 0.4,
                          borderRadius: 1.5,
                        }}
                      >
                        <StarRoundedIcon sx={{ fontSize: 13 }} />
                        {parseFloat(rating).toFixed(1)}
                      </Box>
                    )}
                  </Stack>

                  {/* View Details Button */}
                  <Button
                    fullWidth
                    endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />}
                    onClick={() => navigate(`/shop/${product._id}`)}
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      bgcolor: "#1a1a2e",
                      color: "#e8b84b",
                      "&:hover": { bgcolor: "#2a2a4e" },
                      py: 1,
                    }}
                  >
                    View Details
                  </Button>
                </Box>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default ShopPage;
