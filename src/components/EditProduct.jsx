import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { updateProduct } from "../service/productApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const EditProduct = ({ open, product, refreshProducts, handleClose }) => {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  if (!formData) return null;

  const queryClient = useQueryClient();

  const handleUpdate = () => {
    updateMutation.mutate(formData);
  };

  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      handleClose();
    },
  });

  {
    /* const handleUpdate = async () => {
    await updateProduct(formData);

    refreshProducts();
    handleClose();
  };
*/
  }

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Edit Product</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={2}>
          <TextField
            value={formData.product_name}
            onChange={(e) =>
              setFormData({ ...formData, product_name: e.target.value })
            }
          />
          <Button
            variant="contained"
            onClick={handleUpdate}
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending ? "Updating..." : "Update Product"}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default EditProduct;
