import React from "react";
import {
  Box,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Avatar,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80";

const ProductList = ({ products, onEdit, onDelete }) => {
  if (!products || products.length === 0) {
    return (
      <Box
        sx={{
          py: 10,
          textAlign: "center",
        }}
      >
        <Inventory2OutlinedIcon
          sx={{
            fontSize: 70,
            color: "#ccc",
            mb: 2,
          }}
        />

        <Typography variant="h6">No Products Found</Typography>
      </Box>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 4,
        border: "1px solid #ECE8DF",
      }}
    >
      <Table>
        <TableHead>
          <TableRow
            sx={{
              bgcolor: "#F8F7F4",
            }}
          >
            <TableCell>Product</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Rating</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((product) => (
            <TableRow key={product._id} hover>
              {/* Product */}

              <TableCell>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Avatar
                    src={product.product_image || FALLBACK_IMAGE}
                    variant="rounded"
                    sx={{
                      width: 60,
                      height: 60,
                    }}
                  />

                  <Box>
                    <Typography fontWeight={600}>
                      {product.product_name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {product.product_data?.descrption?.slice(0, 60)}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>

              {/* Price */}

              <TableCell>
                ₹
                {Number(product.product_data?.prize || 0).toLocaleString(
                  "en-IN",
                )}
              </TableCell>

              {/* Rating */}

              <TableCell>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <StarRoundedIcon
                    sx={{
                      color: "#f59e0b",
                      fontSize: 18,
                    }}
                  />

                  {product.product_data?.rating || "-"}
                </Box>
              </TableCell>

              {/* Status */}

              <TableCell>
                {product.product_data?.is_new ? (
                  <Chip
                    label="New"
                    sx={{
                      bgcolor: "#FEF3D6",
                      color: "#B07800",
                    }}
                  />
                ) : (
                  <Chip label="Active" color="success" size="small" />
                )}
              </TableCell>

              {/* Actions */}

              <TableCell align="center">
                <IconButton onClick={() => onEdit(product)}>
                  <EditRoundedIcon />
                </IconButton>

                <IconButton color="error" onClick={() => onDelete(product._id)}>
                  <DeleteOutlineRoundedIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductList;
