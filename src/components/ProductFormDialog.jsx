import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import Grid from "@mui/material/Grid";

const EMPTY_FORM = {
  product_name: "",
  product_image: "",
  product_data: { prize: "", descrption: "", rating: "", is_new: false },
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    "& fieldset": { borderColor: "#e0ddd8", borderWidth: "1.5px" },
    "&:hover fieldset": { borderColor: "#1a1a2e" },
    "&.Mui-focused fieldset": { borderColor: "#1a1a2e" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1a1a2e" },
};

const ProductFormDialog = ({ open, mode, product, onSubmit, onClose }) => {
  const isEdit = mode === "edit";
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit && product) setFormData(product);
    else setFormData(EMPTY_FORM);
    setErrors({});
  }, [open, product, isEdit]);

  const setRoot = (key, value) =>
    setFormData((prev) => ({ ...prev, [key]: value }));
  const setNested = (key, value) =>
    setFormData((prev) => ({
      ...prev,
      product_data: { ...prev.product_data, [key]: value },
    }));

  const validate = () => {
    const e = {};
    if (!formData.product_name.trim())
      e.product_name = "Product name is required";
    if (!formData.product_data.prize) e.prize = "Price is required";
    if (
      formData.product_data.rating &&
      (isNaN(formData.product_data.rating) ||
        Number(formData.product_data.rating) < 0 ||
        Number(formData.product_data.rating) > 5)
    )
      e.rating = "Rating must be 0–5";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      keepMounted={false}
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            border: "1.5px solid #e8e6e0",
            boxShadow: "0 20px 60px rgba(26,26,46,0.15)",
          },
        },
      }}
    >
      {/* Header */}
      <DialogTitle sx={{ pb: 0, pt: 2.5, px: 3 }}>
        <Stack
          direction="row"
          sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#1a1a2e",
              }}
            >
              {isEdit ? "Edit Product" : "Add New Product"}
            </Typography>
            <Typography sx={{ fontSize: "0.78rem", color: "#9a9a9a", mt: 0.3 }}>
              {isEdit
                ? "Update the product details below."
                : "Fill in the details to list a new product."}
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{ mt: 0.5, color: "#9a9a9a" }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ mt: 3, px: 3, pb: 3, overflow: "visible" }}>
        <Stack spacing={2.5}>
          {/* Product Name */}
          <TextField
            label="Product Name"
            required
            fullWidth
            value={formData.product_name}
            onChange={(e) => setRoot("product_name", e.target.value)}
            error={!!errors.product_name}
            helperText={errors.product_name}
            placeholder="e.g. Premium Wrist Watch"
            sx={inputSx}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          {/* Image URL */}
          <TextField
            label="Image URL"
            fullWidth
            value={formData.product_image}
            onChange={(e) => setRoot("product_image", e.target.value)}
            placeholder="https://example.com/image.jpg"
            sx={inputSx}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <ImageOutlinedIcon
                      sx={{ fontSize: 18, color: "#b0aaa0" }}
                    />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Image Preview */}
          {formData.product_image && (
            <Box
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                height: 140,
                border: "1.5px solid #e8e6e0",
              }}
            >
              <img
                src={formData.product_image}
                alt="preview"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </Box>
          )}

          {/* Price + Rating */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Price"
                required
                fullWidth
                type="number"
                value={formData.product_data.prize}
                onChange={(e) => setNested("prize", e.target.value)}
                error={!!errors.prize}
                helperText={errors.prize}
                placeholder="999"
                sx={inputSx}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CurrencyRupeeRoundedIcon
                          sx={{ fontSize: 16, color: "#b0aaa0" }}
                        />
                      </InputAdornment>
                    ),
                  },
                  htmlInput: { min: 0, step: 1 },
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Rating (0–5)"
                fullWidth
                type="number"
                value={formData.product_data.rating}
                onChange={(e) => setNested("rating", e.target.value)}
                error={!!errors.rating}
                helperText={errors.rating}
                placeholder="4.5"
                sx={inputSx}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <StarOutlineRoundedIcon
                          sx={{ fontSize: 16, color: "#b0aaa0" }}
                        />
                      </InputAdornment>
                    ),
                  },
                  htmlInput: { min: 0, max: 5, step: 0.1 },
                }}
              />
            </Grid>
          </Grid>

          {/* Description */}
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.product_data.descrption}
            onChange={(e) => setNested("descrption", e.target.value)}
            placeholder="Describe the product features, materials, or details…"
            sx={inputSx}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          {/* Is New checkbox */}
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.product_data.is_new}
                onChange={(e) => setNested("is_new", e.target.checked)}
                sx={{
                  color: "#e0ddd8",
                  "&.Mui-checked": { color: "#1a1a2e" },
                }}
              />
            }
            label={
              <Typography
                variant="body2"
                sx={{ color: "#5a5a6a", fontSize: "0.85rem" }}
              >
                Mark as{" "}
                <Box
                  component="span"
                  sx={{ color: "#e8b84b", fontWeight: 700 }}
                >
                  New Arrival
                </Box>
              </Typography>
            }
          />

          {/* Submit */}
          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={loading}
            startIcon={
              isEdit ? <SaveRoundedIcon /> : <AddCircleOutlineRoundedIcon />
            }
            sx={{
              py: 1.5,
              fontSize: "0.95rem",
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              bgcolor: "#1a1a2e",
              color: "#e8b84b",
              "&:hover": { bgcolor: "#2a2a4e" },
              "&.Mui-disabled": { bgcolor: "#e8e6e0", color: "#b0aaa0" },
            }}
          >
            {loading ? "Saving…" : isEdit ? "Save Changes" : "Add Product"}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default ProductFormDialog;
