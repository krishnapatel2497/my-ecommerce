import React from "react";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.product_data?.prize || 0) * item.quantity,
    0,
  );

  const deliveryCharge = totalPrice > 999 ? 0 : 99;
  const discount = totalPrice > 2000 ? 500 : 0;
  const grandTotal = totalPrice + deliveryCharge - discount;

  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          px: 2,
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            bgcolor: "#f4f1eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 1,
          }}
        >
          <ShoppingBagOutlinedIcon sx={{ fontSize: 36, color: "#1a1a2e" }} />
        </Box>
        <Typography
          sx={{
            fontSize: { xs: 20, sm: 22 },
            fontWeight: 700,
            color: "#1a1a2e",
            letterSpacing: -0.5,
            textAlign: "center",
          }}
        >
          Your cart is empty
        </Typography>
        <Typography
          sx={{ color: "#888", fontSize: 14, mb: 2, textAlign: "center" }}
        >
          Looks like you haven't added anything yet.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/shop")}
          sx={{
            bgcolor: "#1a1a2e",
            color: "#e8b84b",
            fontWeight: 700,
            borderRadius: 2,
            px: 4,
            py: 1.2,
            fontSize: 14,
            textTransform: "none",
            "&:hover": { bgcolor: "#2a2a4e" },
          }}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2, md: 5 },
        maxWidth: 1200,
        mx: "auto",
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ mb: 4, alignItems: { xs: "flex-start", sm: "center" } }}
      >
        <Typography
          sx={{
            fontSize: { xs: 22, sm: 28 },
            fontWeight: 800,
            color: "#1a1a2e",
            letterSpacing: -0.5,
          }}
        >
          Shopping Cart
        </Typography>
        <Box
          sx={{
            bgcolor: "#1a1a2e",
            color: "#e8b84b",
            fontWeight: 700,
            fontSize: 12,
            borderRadius: 5,
            px: 1.5,
            py: 0.4,
            lineHeight: 1.6,
          }}
        >
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        sx={{ alignItems: "flex-start" }}
      >
        {/* Cart Items */}
        <Stack spacing={2} sx={{ flex: 1, width: "100%" }}>
          {cartItems.map((item) => (
            <Box
              key={item._id}
              sx={{
                bgcolor: "#fff",
                borderRadius: 3,
                p: { xs: 2, sm: 2.5 },
                border: "1px solid #ece9e1",
                transition: "box-shadow 0.2s",
                "&:hover": { boxShadow: "0 4px 20px rgba(26,26,46,0.08)" },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  alignItems: { xs: "flex-start", sm: "center" },
                  justifyContent: "space-between",
                }}
              >
                {/* Product Image + Info */}
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", width: "100%" }}
                >
                  <Box
                    sx={{
                      width: { xs: 70, sm: 88 },
                      height: { xs: 70, sm: 88 },
                      borderRadius: 2.5,
                      overflow: "hidden",
                      flexShrink: 0,
                      border: "1px solid #f0ede6",
                      bgcolor: "#faf9f6",
                    }}
                  >
                    <img
                      src={item.product_image}
                      alt={item.product_name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: 14, sm: 15 },
                        color: "#1a1a2e",
                        mb: 0.5,
                        lineHeight: 1.3,
                        wordBreak: "break-word",
                      }}
                    >
                      {item.product_name}
                    </Typography>
                    <Typography
                      sx={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e" }}
                    >
                      ₹
                      {Number(item.product_data?.prize).toLocaleString("en-IN")}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#aaa", mt: 0.3 }}>
                      ₹
                      {(
                        Number(item.product_data?.prize) * item.quantity
                      ).toLocaleString("en-IN")}{" "}
                      total
                    </Typography>
                  </Box>
                </Stack>

                {/* Quantity Controls */}
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{
                    alignItems: "center",
                    alignSelf: { xs: "flex-end", sm: "center" },
                    flexShrink: 0,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={() => dispatch(decreaseQty(item._id))}
                    sx={{
                      bgcolor: "#f4f1eb",
                      "&:hover": { bgcolor: "#ece9e1" },
                      width: 30,
                      height: 30,
                    }}
                  >
                    <RemoveRoundedIcon sx={{ fontSize: 16 }} />
                  </IconButton>

                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: 15,
                      minWidth: 28,
                      textAlign: "center",
                      color: "#1a1a2e",
                    }}
                  >
                    {item.quantity}
                  </Typography>

                  <IconButton
                    size="small"
                    onClick={() => dispatch(increaseQty(item._id))}
                    sx={{
                      bgcolor: "#1a1a2e",
                      color: "#e8b84b",
                      "&:hover": { bgcolor: "#2a2a4e" },
                      width: 30,
                      height: 30,
                    }}
                  >
                    <AddRoundedIcon sx={{ fontSize: 16 }} />
                  </IconButton>

                  <IconButton
                    size="small"
                    onClick={() => dispatch(removeFromCart(item._id))}
                    sx={{
                      ml: 1,
                      color: "#e74c3c",
                      bgcolor: "#fff5f5",
                      "&:hover": { bgcolor: "#ffe0e0" },
                      width: 30,
                      height: 30,
                    }}
                  >
                    <DeleteRoundedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>

        {/* Order Summary */}
        <Box
          sx={{
            width: { xs: "100%", md: 320 },
            flexShrink: 0,
            bgcolor: "#fff",
            borderRadius: 3,
            border: "1px solid #ece9e1",
            overflow: "hidden",
          }}
        >
          {/* Summary Header */}
          <Box sx={{ bgcolor: "#1a1a2e", px: 3, py: 2 }}>
            <Typography
              sx={{ color: "#e8b84b", fontWeight: 800, fontSize: 16 }}
            >
              Order Summary
            </Typography>
          </Box>

          {/* Summary Body */}
          <Box sx={{ px: 3, py: 2.5 }}>
            <Stack spacing={1.5}>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: 14, color: "#666" }}>
                  Subtotal ({totalItems} items)
                </Typography>
                <Typography
                  sx={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}
                >
                  ₹{totalPrice.toLocaleString("en-IN")}
                </Typography>
              </Stack>

              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: 14, color: "#666" }}>
                  Delivery
                </Typography>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: deliveryCharge === 0 ? "#27ae60" : "#1a1a2e",
                  }}
                >
                  {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                </Typography>
              </Stack>

              {discount > 0 && (
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Typography sx={{ fontSize: 14, color: "#666" }}>
                    Discount
                  </Typography>
                  <Typography
                    sx={{ fontSize: 14, fontWeight: 600, color: "#e74c3c" }}
                  >
                    − ₹{discount.toLocaleString("en-IN")}
                  </Typography>
                </Stack>
              )}
            </Stack>

            <Box sx={{ my: 2, borderTop: "1px dashed #e8e6e0" }} />

            <Stack
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Typography
                sx={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e" }}
              >
                Total
              </Typography>
              <Typography
                sx={{ fontSize: 20, fontWeight: 800, color: "#1a1a2e" }}
              >
                ₹{grandTotal.toLocaleString("en-IN")}
              </Typography>
            </Stack>

            {discount > 0 && (
              <Box
                sx={{
                  mt: 1.5,
                  bgcolor: "#f0faf4",
                  border: "1px solid #c3e6cb",
                  borderRadius: 1.5,
                  px: 1.5,
                  py: 0.8,
                }}
              >
                <Typography
                  sx={{ fontSize: 12, color: "#27ae60", fontWeight: 600 }}
                >
                  🎉 You saved ₹{discount.toLocaleString("en-IN")} on this
                  order!
                </Typography>
              </Box>
            )}

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 2.5,
                bgcolor: "#1a1a2e",
                color: "#e8b84b",
                fontWeight: 800,
                fontSize: 15,
                borderRadius: 2,
                py: 1.4,
                textTransform: "none",
                letterSpacing: 0.2,
                "&:hover": { bgcolor: "#2a2a4e" },
              }}
            >
              Proceed to Checkout →
            </Button>

            <Button
              fullWidth
              variant="outlined"
              color="error"
              onClick={() => dispatch(clearCart())}
              sx={{
                mt: 1.2,
                fontWeight: 600,
                fontSize: 13,
                borderRadius: 2,
                py: 1,
                textTransform: "none",
                borderColor: "#f5c6cb",
                color: "#e74c3c",
                "&:hover": { bgcolor: "#fff5f5", borderColor: "#e74c3c" },
              }}
            >
              Clear Cart
            </Button>

            <Typography
              onClick={() => navigate("/shop")}
              sx={{
                mt: 2,
                fontSize: 13,
                color: "#999",
                textAlign: "center",
                cursor: "pointer",
                "&:hover": { color: "#1a1a2e" },
                transition: "color 0.2s",
              }}
            >
              ← Continue Shopping
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default CartPage;
