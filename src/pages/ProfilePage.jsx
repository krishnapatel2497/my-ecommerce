import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  InputAdornment,
  Skeleton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

import ProductList from "../components/ProductList";
import ProductFormDialog from "../components/ProductFormDialog";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "../service/productApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useProducts } from "../hooks/useProducts";

const FILTERS = [
  {
    label: "All",
    key: "all",
    icon: <GridViewRoundedIcon sx={{ fontSize: 15 }} />,
  },
  {
    label: "New Arrivals",
    key: "new",
    icon: <AutoAwesomeRoundedIcon sx={{ fontSize: 15 }} />,
  },
  {
    label: "Top Rated",
    key: "top",
    icon: <StarRoundedIcon sx={{ fontSize: 15 }} />,
  },
];

const StatCard = ({ label, value, gold }) => (
  <Box>
    <Typography
      sx={{
        fontSize: { xs: 9, sm: 10 },
        color: "#6a7a9b",
        textTransform: "uppercase",
        letterSpacing: "1px",
        mb: 0.3,
      }}
    >
      {label}
    </Typography>
    <Typography
      sx={{
        fontSize: { xs: 22, sm: 26, md: 28 },
        fontWeight: 700,
        color: gold ? "#e8b84b" : "#fff",
        fontFamily: "'Playfair Display', serif",
        lineHeight: 1.2,
      }}
    >
      {value}
    </Typography>
  </Box>
);

const ProductsPage = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState("add");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = (message, severity = "success") =>
    setToast({ open: true, message, severity });

  const { data, isLoading, error } = useProducts();
  const products = data?.products || [];
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      showToast("Product Added!");
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      showToast("Product updated!");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      showToast("Product deleted!");
    },
  });

  const handleOpenAdd = () => {
    setDialogMode("add");
    setSelectedProduct(null);
    setDialogOpen(true);
  };

  const handleEdit = (product) => {
    setDialogMode("edit");
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const handleSubmit = async (formData) => {
    const base = dialogMode === "edit" ? selectedProduct : {};
    const cleanData = {
      product_id: formData._id,
      product_name: formData.product_name || base.product_name,
      product_image: formData.product_image || base.product_image,
      product_data: {
        prize:
          Number(formData.product_data?.prize ?? base.product_data?.prize) || 0,
        descrption:
          formData.product_data?.descrption ??
          base.product_data?.descrption ??
          "",
        rating:
          Number(formData.product_data?.rating ?? base.product_data?.rating) ||
          0,
        is_new:
          formData.product_data?.is_new ?? base.product_data?.is_new ?? false,
      },
    };

    try {
      if (dialogMode === "edit") {
        updateMutation.mutate(cleanData);
      } else {
        createMutation.mutate(cleanData);
      }
      setDialogOpen(false);
    } catch {
      showToast("Network error. Try again.", "error");
    }
  };

  const handleDelete = (id) => deleteMutation.mutate(id);

  if (error) return <Alert severity="error">Failed to load products.</Alert>;

  let filtered = products;
  if (activeFilter === "new")
    filtered = products.filter((p) => p.product_data?.is_new);
  if (activeFilter === "top")
    filtered = products.filter((p) => Number(p.product_data?.rating) >= 4.5);
  if (search)
    filtered = filtered.filter((p) =>
      p.product_name?.toLowerCase().includes(search.toLowerCase()),
    );

  return (
    <Box sx={{ p: { xs: 0, sm: 1, md: 0 } }}>
      {/* Stats Bar */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(3, 1fr)", sm: "repeat(3, auto)" },
          gap: { xs: 1.5, sm: 2 },
          mb: 3,
          bgcolor: "#1a1a2e",
          borderRadius: 3,
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 3 },
        }}
      >
        {[
          { label: "Total Products", value: products.length, gold: false },
          {
            label: "New Arrivals",
            value: products.filter((p) => p.product_data?.is_new).length,
            gold: true,
          },
          {
            label: "Top Rated (≥4.5)",
            value: products.filter((p) => Number(p.product_data?.rating) >= 4.5)
              .length,
            gold: false,
          },
        ].map((stat, i) => (
          <Box
            key={stat.label}
            sx={{
              borderLeft: i > 0 ? "1px solid #2a2a3e" : "none",
              pl: i > 0 ? { xs: 1.5, sm: 2 } : 0,
            }}
          >
            <StatCard {...stat} />
          </Box>
        ))}
      </Box>

      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          mb: 2,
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
                px: { xs: 1.2, sm: 1.5 },
                py: 0.7,
                borderRadius: 5,
                cursor: "pointer",
                fontSize: { xs: 11, sm: 12 },
                fontWeight: 600,
                border: "1.5px solid",
                borderColor: activeFilter === f.key ? "#1a1a2e" : "#e0ddd8",
                bgcolor: activeFilter === f.key ? "#1a1a2e" : "#fff",
                color: activeFilter === f.key ? "#e8b84b" : "#5a5a6a",
                transition: "all 0.15s",
                userSelect: "none",
                "&:hover": { borderColor: "#1a1a2e" },
              }}
            >
              {f.icon}
              {f.label}
            </Box>
          ))}
        </Stack>

        {/* Search + Add */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ width: { xs: "100%", sm: "auto" }, flexShrink: 0 }}
        >
          <TextField
            size="small"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              flex: { xs: 1, sm: "unset" },
              width: { xs: "auto", sm: 200, md: 220 },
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
                    <SearchRoundedIcon
                      sx={{ fontSize: 18, color: "#b0aaa0" }}
                    />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={handleOpenAdd}
            sx={{
              height: 40,
              px: { xs: 1.8, sm: 2.5 },
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              fontSize: { xs: "0.8rem", sm: "0.85rem" },
              bgcolor: "#1a1a2e",
              color: "#e8b84b",
              whiteSpace: "nowrap",
              flexShrink: 0,
              "&:hover": { bgcolor: "#2a2a4e" },
            }}
          >
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" } }}
            >
              Add Product
            </Box>
            <Box
              component="span"
              sx={{ display: { xs: "inline", sm: "none" } }}
            >
              Add
            </Box>
          </Button>
        </Stack>
      </Box>

      {/* Subtitle */}
      <Typography sx={{ fontSize: 13, color: "#9a9a9a", mb: 2 }}>
        {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        {search ? ` · matching "${search}"` : ""}
      </Typography>

      {/* Grid */}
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
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {[...Array(8)].map((_, i) => (
            <Box key={i}>
              <Skeleton
                variant="rectangular"
                height={200}
                sx={{ borderRadius: 3 }}
              />
              <Skeleton height={28} sx={{ mt: 1 }} />
              <Skeleton height={20} width="60%" />
            </Box>
          ))}
        </Box>
      ) : (
        <ProductList
          products={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      <ProductFormDialog
        open={dialogOpen}
        mode={dialogMode}
        product={selectedProduct}
        onSubmit={handleSubmit}
        onClose={() => setDialogOpen(false)}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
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

export default ProductsPage;
