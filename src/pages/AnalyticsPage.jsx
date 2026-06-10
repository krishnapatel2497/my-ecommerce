import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Chip,
  Paper,
  Skeleton,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { useProducts } from "../hooks/useProducts";

const statCardSx = {
  bgcolor: "#fff",
  borderRadius: 3,
  border: "1.5px solid #e8e6e0",
  p: 2.5,
  display: "flex",
  flexDirection: "column",
  gap: 1,
};

const iconBoxSx = (color) => ({
  width: 42,
  height: 42,
  borderRadius: 2,
  bgcolor: color,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const PRICE_RANGES = [
  { label: "Under ₹500", min: 0, max: 499 },
  { label: "₹500 – ₹1,999", min: 500, max: 1999 },
  { label: "₹2,000 – ₹4,999", min: 2000, max: 4999 },
  { label: "₹5,000+", min: 5000, max: Infinity },
];

const AnalyticsPage = () => {
  //const [products, setProducts] = useState([]);
  //const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("product_name");
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  const { data, isLoading, error } = useProducts();

  const products = data?.products || [];

  {
    /*useEffect(() => {
    getProducts()
      .then((data) => setProducts(data.products || []))
      .catch(() =>
        setToast({
          open: true,
          message: "Failed to load products.",
          severity: "error",
        }),
      )
      .finally(() => setLoading(false));
  }, []);*/
  }

  //useMemo : calculation ne memoize kare che, etle component re-render thay tyare darek vakhat calculation fari thi na chale
  const totalCatalogueValue = useMemo(
    () =>
      products.reduce((sum, p) => sum + Number(p.product_data?.prize || 0), 0),
    [products], //Dependencies change thay tyare j function fari execute thase
  );

  const avgRating = useMemo(() => {
    const rated = products.filter((p) => p.product_data?.rating);
    if (!rated.length) return 0;
    return (
      rated.reduce((s, p) => s + Number(p.product_data.rating), 0) /
      rated.length
    ).toFixed(1);
  }, [products]);

  const newCount = products.filter((p) => p.product_data?.is_new).length;

  const top5 = useMemo(
    () =>
      [...products]
        .filter((p) => p.product_data?.rating)
        .sort(
          (a, b) =>
            Number(b.product_data.rating) - Number(a.product_data.rating),
        )
        .slice(0, 5),
    [products],
  );

  const priceRangeCounts = useMemo(
    () =>
      PRICE_RANGES.map((r) => ({
        ...r,
        count: products.filter((p) => {
          const price = Number(p.product_data?.prize || 0);
          return price >= r.min && price <= r.max;
        }).length,
      })),
    [products],
  );

  const maxCount = Math.max(...priceRangeCounts.map((r) => r.count), 1);

  const handleSort = (col) => {
    if (orderBy === col) setOrder((o) => (o === "asc" ? "desc" : "asc"));
    else {
      setOrderBy(col);
      setOrder("asc");
    }
  };

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      let va, vb;
      if (orderBy === "product_name") {
        va = a.product_name || "";
        vb = b.product_name || "";
      } else if (orderBy === "prize") {
        va = Number(a.product_data?.prize || 0);
        vb = Number(b.product_data?.prize || 0);
      } else if (orderBy === "rating") {
        va = Number(a.product_data?.rating || 0);
        vb = Number(b.product_data?.rating || 0);
      } else {
        va = "";
        vb = "";
      }
      if (va < vb) return order === "asc" ? -1 : 1;
      if (va > vb) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [products, order, orderBy]);

  if (isLoading) {
    return (
      <Box sx={{ p: { xs: 2, md: 3.5 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: 2,
            mb: 3,
          }}
        >
          {[...Array(4)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={110}
              sx={{ borderRadius: 3 }}
            />
          ))}
        </Box>
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3 }} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3.5 } }}>
      {/* Page title */}
      <Box sx={{ mb: 3 }}>
        <Typography
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 26,
            fontWeight: 700,
            color: "#1a1a2e",
          }}
        >
          Analytics
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#9a9a9a", mt: 0.3 }}>
          Overview of your product catalogue
        </Typography>
      </Box>

      {/* Stat Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box sx={statCardSx}>
          <Box sx={iconBoxSx("#e8f0fe")}>
            <Inventory2RoundedIcon sx={{ fontSize: 22, color: "#185FA5" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#9a9a9a",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              Total Products
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1.2,
              }}
            >
              {products.length}
            </Typography>
          </Box>
        </Box>

        <Box sx={statCardSx}>
          <Box sx={iconBoxSx("#e8f8f0")}>
            <CurrencyRupeeRoundedIcon sx={{ fontSize: 22, color: "#0F6E56" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#9a9a9a",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              Catalogue Value
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1.2,
              }}
            >
              ₹{totalCatalogueValue.toLocaleString("en-IN")}
            </Typography>
          </Box>
        </Box>

        <Box sx={statCardSx}>
          <Box sx={iconBoxSx("#fef9e8")}>
            <StarRoundedIcon sx={{ fontSize: 22, color: "#BA7517" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#9a9a9a",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              Avg Rating
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1.2,
              }}
            >
              {avgRating}{" "}
              <Typography
                component="span"
                sx={{ fontSize: 13, color: "#9a9a9a" }}
              >
                / 5
              </Typography>
            </Typography>
          </Box>
        </Box>

        <Box sx={statCardSx}>
          <Box sx={iconBoxSx("#f0edfe")}>
            <AutoAwesomeRoundedIcon sx={{ fontSize: 22, color: "#534AB7" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                color: "#9a9a9a",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              New Arrivals
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1.2,
              }}
            >
              {newCount}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Bottom two-col layout */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1fr 320px" },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        {/* Sortable Table */}
        <Box>
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 700,
              color: "#1a1a2e",
              mb: 1.5,
              fontFamily: "'Playfair Display', serif",
            }}
          >
            All Products
          </Typography>
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              border: "1.5px solid #e8e6e0",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f4f2ee" }}>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#5a5a6a",
                      borderBottom: "1.5px solid #e0ddd8",
                    }}
                  >
                    <TableSortLabel
                      active={orderBy === "product_name"}
                      direction={orderBy === "product_name" ? order : "asc"}
                      onClick={() => handleSort("product_name")}
                    >
                      Name
                    </TableSortLabel>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#5a5a6a",
                      borderBottom: "1.5px solid #e0ddd8",
                    }}
                  >
                    <TableSortLabel
                      active={orderBy === "prize"}
                      direction={orderBy === "prize" ? order : "asc"}
                      onClick={() => handleSort("prize")}
                    >
                      Price
                    </TableSortLabel>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#5a5a6a",
                      borderBottom: "1.5px solid #e0ddd8",
                    }}
                  >
                    <TableSortLabel
                      active={orderBy === "rating"}
                      direction={orderBy === "rating" ? order : "asc"}
                      onClick={() => handleSort("rating")}
                    >
                      Rating
                    </TableSortLabel>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#5a5a6a",
                      borderBottom: "1.5px solid #e0ddd8",
                    }}
                  >
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedProducts.map((p, i) => (
                  <TableRow
                    key={p._id || i}
                    sx={{
                      "&:hover": { bgcolor: "#f9f8f6" },
                      "&:last-child td": { borderBottom: 0 },
                    }}
                  >
                    <TableCell
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#1a1a2e",
                        maxWidth: 180,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.product_name}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: 13,
                        color: "#1a1a2e",
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                      }}
                    >
                      ₹
                      {Number(p.product_data?.prize || 0).toLocaleString(
                        "en-IN",
                      )}
                    </TableCell>
                    <TableCell sx={{ fontSize: 13 }}>
                      {p.product_data?.rating ? (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.4,
                          }}
                        >
                          <StarRoundedIcon
                            sx={{ fontSize: 13, color: "#BA7517" }}
                          />
                          <Typography
                            sx={{
                              fontSize: 13,
                              fontWeight: 600,
                              color: "#1a1a2e",
                            }}
                          >
                            {parseFloat(p.product_data.rating).toFixed(1)}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography sx={{ fontSize: 12, color: "#c0b8b0" }}>
                          —
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {p.product_data?.is_new ? (
                        <Chip
                          label="New"
                          size="small"
                          sx={{
                            bgcolor: "#1a1a2e",
                            color: "#e8b84b",
                            fontSize: 10,
                            fontWeight: 700,
                            height: 20,
                          }}
                        />
                      ) : (
                        <Chip
                          label="Active"
                          size="small"
                          sx={{
                            bgcolor: "#e1f5ee",
                            color: "#085041",
                            fontSize: 10,
                            fontWeight: 600,
                            height: 20,
                          }}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {sortedProducts.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      sx={{
                        textAlign: "center",
                        py: 4,
                        color: "#9a9a9a",
                        fontSize: 13,
                      }}
                    >
                      No products found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Right column */}
        <Stack spacing={2.5}>
          {/* Top 5 Rated */}
          <Box
            sx={{
              bgcolor: "#fff",
              borderRadius: 3,
              border: "1.5px solid #e8e6e0",
              p: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "#1a1a2e",
                mb: 1.5,
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Top 5 rated
            </Typography>
            <Stack spacing={1}>
              {top5.length === 0 && (
                <Typography sx={{ fontSize: 13, color: "#9a9a9a" }}>
                  No rated products.
                </Typography>
              )}
              {top5.map((p, i) => (
                <Box
                  key={p._id || i}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: 1,
                    borderRadius: 2,
                    "&:hover": { bgcolor: "#f9f8f6" },
                  }}
                >
                  <Typography
                    sx={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      bgcolor: i === 0 ? "#1a1a2e" : "#f0ede8",
                      color: i === 0 ? "#e8b84b" : "#888",
                      fontSize: 11,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#1a1a2e",
                      flex: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.product_name}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.3,
                      bgcolor: "#fef3d6",
                      px: 0.8,
                      py: 0.3,
                      borderRadius: 1.5,
                    }}
                  >
                    <StarRoundedIcon sx={{ fontSize: 12, color: "#BA7517" }} />
                    <Typography
                      sx={{ fontSize: 12, fontWeight: 600, color: "#BA7517" }}
                    >
                      {parseFloat(p.product_data.rating).toFixed(1)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Price Range Breakdown */}
          <Box
            sx={{
              bgcolor: "#fff",
              borderRadius: 3,
              border: "1.5px solid #e8e6e0",
              p: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "#1a1a2e",
                mb: 1.5,
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Price range
            </Typography>
            <Stack spacing={1.2}>
              {priceRangeCounts.map((r) => (
                <Box key={r.label}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 0.4,
                    }}
                  >
                    <Typography sx={{ fontSize: 12, color: "#5a5a6a" }}>
                      {r.label}
                    </Typography>
                    <Typography
                      sx={{ fontSize: 12, fontWeight: 600, color: "#1a1a2e" }}
                    >
                      {r.count}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      height: 6,
                      bgcolor: "#f0ede8",
                      borderRadius: 3,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        height: "100%",
                        width: `${(r.count / maxCount) * 100}%`,
                        bgcolor: "#1a1a2e",
                        borderRadius: 3,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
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

export default AnalyticsPage;
