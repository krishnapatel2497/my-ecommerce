import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Chip,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";

import { useProducts } from "../hooks/useProducts";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // const [product, setProduct] = useState(null);
  //const [related, setRelated] = useState([]);
  //const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [relatedImgErrors, setRelatedImgErrors] = useState({});
  const [toast, setToast] = useState({ open: false, message: "" });

  const { data, isLoading, error } = useProducts();

  const allProducts = data?.products || [];

  const product = allProducts?.find((p) => p._id === id);

  const related = allProducts.filter((p) => p._id !== id).slice(0, 4);

  useEffect(() => {
    setImgError(false);
    setRelatedImgErrors({});
  }, [id]);
  {
    /*useEffect(() => {
    setLoading(true);
    setImgError(false);
    getProducts()
      .then((data) => {
        const all = data.products || [];
        const found = all.find((p) => p._id === id);
        setProduct(found || null);
        setRelated(all.filter((p) => p._id !== id).slice(0, 4));
      })
      .finally(() => setLoading(false));
  }, [id]);
*/
  }

  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleAddToCart = () => {
    if (!product) return;

    dispatch(addToCart(product));

    setToast({
      open: true,
      message: `"${product.product_name}" has been added to your cart`,
    });
  };

  // Check if already in cart
  const inCart = cartItems.some((item) => item._id === id);

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, md: 5 }, py: 4 }}>
        <Skeleton width={120} height={36} sx={{ mb: 3, borderRadius: 2 }} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 4,
          }}
        >
          <Skeleton
            variant="rectangular"
            height={420}
            sx={{ borderRadius: 3 }}
          />
          <Box>
            <Skeleton height={40} width="80%" sx={{ mb: 1 }} />
            <Skeleton height={24} width="40%" sx={{ mb: 2 }} />
            <Skeleton height={20} sx={{ mb: 1 }} />
            <Skeleton height={20} sx={{ mb: 1 }} />
            <Skeleton height={20} width="70%" sx={{ mb: 3 }} />
            <Skeleton height={50} sx={{ borderRadius: 2 }} />
          </Box>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 10, textAlign: "center" }}>
        <Typography color="error">Failed to load products</Typography>
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ px: { xs: 2, md: 5 }, py: 10, textAlign: "center" }}>
        <Typography
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 24,
            fontWeight: 700,
            color: "#1a1a2e",
            mb: 1,
          }}
        >
          Product not found
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#9a9a9a", mb: 3 }}>
          This product may have been removed.
        </Typography>
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/shop")}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            bgcolor: "#1a1a2e",
            color: "#e8b84b",
            "&:hover": { bgcolor: "#2a2a4e" },
          }}
        >
          Back to Shop
        </Button>
      </Box>
    );
  }

  const price = product.product_data?.prize;
  const rating = product.product_data?.rating;
  const isNew = product.product_data?.is_new;
  const description = product.product_data?.descrption;

  return (
    <Box sx={{ px: { xs: 2, md: 5 }, py: 4 }}>
      {/* Back button */}
      <Button
        startIcon={<ArrowBackRoundedIcon sx={{ fontSize: 16 }} />}
        onClick={() => navigate("/shop")}
        sx={{
          mb: 3,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.85rem",
          border: "1.5px solid #e0ddd8",
          color: "#5a5a6a",
          "&:hover": {
            bgcolor: "#f0ede8",
            borderColor: "#1a1a2e",
            color: "#1a1a2e",
          },
        }}
      >
        Back to Shop
      </Button>

      {/* Main Content */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 3, md: 5 },
          mb: 6,
        }}
      >
        {/* Left — Image */}
        <Box>
          <Box
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              border: "1.5px solid #e8e6e0",
              bgcolor: "#fff",
              height: { xs: 280, sm: 380, md: 440 },
              position: "relative",
            }}
          >
            <img
              src={
                imgError || !product.product_image
                  ? FALLBACK_IMAGE
                  : product.product_image
              }
              alt={product.product_name}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {isNew && (
              <Box
                sx={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  bgcolor: "#1a1a2e",
                  color: "#e8b84b",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  px: 1.5,
                  py: 0.6,
                  borderRadius: 2,
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 12 }} />
                New Arrival
              </Box>
            )}
          </Box>
        </Box>

        {/* Right — Info */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Name */}
          <Typography
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontSize: { xs: 24, md: 30 },
              fontWeight: 700,
              color: "#1a1a2e",
              lineHeight: 1.25,
              mb: 1.5,
            }}
          >
            {product.product_name}
          </Typography>

          {/* Star Rating */}
          {rating && (
            <Stack
              direction="row"
              spacing={0.5}
              sx={{ alignItems: "center" }}
              mb={2}
            >
              {[1, 2, 3, 4, 5].map((s) => (
                <StarRoundedIcon
                  key={s}
                  sx={{
                    fontSize: 20,
                    color:
                      s <= Math.round(Number(rating)) ? "#e8b84b" : "#e0ddd8",
                  }}
                />
              ))}
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#1a1a2e",
                  ml: 0.5,
                }}
              >
                {parseFloat(rating).toFixed(1)}
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#9a9a9a" }}>
                / 5
              </Typography>
            </Stack>
          )}

          {/* Price */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: 0.3,
              mb: 2.5,
            }}
          >
            <CurrencyRupeeRoundedIcon
              sx={{ fontSize: 22, color: "#1a1a2e", mb: "-2px" }}
            />
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: { xs: 32, md: 38 },
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1,
              }}
            >
              {Number(price).toLocaleString("en-IN")}
            </Typography>
          </Box>

          {/* Divider */}
          <Box sx={{ height: "1.5px", bgcolor: "#f0ede8", mb: 2.5 }} />

          {/* Description */}
          {description && (
            <Box mb={2.5}>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#9a9a9a",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  mb: 0.8,
                }}
              >
                Description
              </Typography>
              <Typography
                sx={{ fontSize: 14, color: "#3a3a4a", lineHeight: 1.8 }}
              >
                {description}
              </Typography>
            </Box>
          )}

          {/* Highlights */}
          <Stack spacing={0.8} mb={3}>
            {[
              "Premium quality product",
              "Verified by our team",
              "Easy returns within 7 days",
            ].map((f) => (
              <Stack
                key={f}
                direction="row"
                spacing={1}
                sx={{ alignItems: "center" }}
              >
                <CheckCircleOutlineRoundedIcon
                  sx={{ fontSize: 16, color: "#1D9E75" }}
                />
                <Typography sx={{ fontSize: 13, color: "#5a5a6a" }}>
                  {f}
                </Typography>
              </Stack>
            ))}
          </Stack>

          {/* Tags */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ flexWrap: "wrap", mt: 2 }}
            mb={3}
          >
            {isNew && (
              <Chip
                label="New Arrival"
                size="small"
                sx={{
                  bgcolor: "#1a1a2e",
                  color: "#e8b84b",
                  fontWeight: 700,
                  fontSize: 11,
                }}
              />
            )}
            {rating && Number(rating) >= 4.5 && (
              <Chip
                label="Top Rated"
                size="small"
                sx={{
                  bgcolor: "#fef3d6",
                  color: "#854F0B",
                  fontWeight: 700,
                  fontSize: 11,
                }}
              />
            )}
            <Chip
              label="In Stock"
              size="small"
              sx={{
                bgcolor: "#e1f5ee",
                color: "#085041",
                fontWeight: 700,
                fontSize: 11,
              }}
            />
          </Stack>

          {/* ── ADD TO CART BUTTON ── */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ mt: 3 }}
          >
            <Button
              fullWidth
              size="large"
              startIcon={<ShoppingCartRoundedIcon />}
              onClick={handleAddToCart}
              sx={{
                py: 1.5,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                bgcolor: inCart ? "#e1f5ee" : "#1a1a2e",
                color: inCart ? "#085041" : "#e8b84b",
                border: "1.5px solid",
                borderColor: inCart ? "#085041" : "#1a1a2e",
                "&:hover": {
                  bgcolor: inCart ? "#c5eddd" : "#2a2a4e",
                },
              }}
            >
              {inCart ? "Add Again to Cart" : "Add to Cart"}
            </Button>

            <Button
              fullWidth
              size="large"
              onClick={() => navigate("/shop/cart")}
              sx={{
                py: 1.5,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.95rem",
                border: "1.5px solid #1a1a2e",
                color: "#1a1a2e",
                "&:hover": { bgcolor: "#f0ede8" },
              }}
            >
              View Cart
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* Related Products */}
      {related.length > 0 && (
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2.5,
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#1a1a2e",
              }}
            >
              You may also like
            </Typography>
            <Button
              endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />}
              onClick={() => navigate("/shop")}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.8rem",
                color: "#1a1a2e",
                "&:hover": { bgcolor: "transparent", color: "#e8b84b" },
              }}
            >
              View all
            </Button>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {related.map((p, i) => (
              <Box
                key={p._id || i}
                onClick={() => navigate(`/shop/${p._id}`)}
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 3,
                  border: "1.5px solid #e8e6e0",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 8px 24px rgba(26,26,46,0.1)",
                  },
                }}
              >
                <Box sx={{ height: 140, overflow: "hidden" }}>
                  <img
                    src={
                      relatedImgErrors[p._id] || !p.product_image
                        ? FALLBACK_IMAGE
                        : p.product_image
                    }
                    alt={p.product_name}
                    onError={() =>
                      setRelatedImgErrors((e) => ({ ...e, [p._id]: true }))
                    }
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </Box>
                <Box sx={{ p: 1.5 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#1a1a2e",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      mb: 0.3,
                    }}
                  >
                    {p.product_name}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#1a1a2e",
                    }}
                  >
                    ₹
                    {Number(p.product_data?.prize || 0).toLocaleString("en-IN")}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={2500}
        onClose={() => setToast({ open: false, message: "" })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setToast({ open: false, message: "" })}
          sx={{ borderRadius: 2 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductDetailPage;
