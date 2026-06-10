import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  TextField,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { createProduct } from "../service/productApi";

const AddProduct = ({ open, refreshProducts, handleClose }) => {
  const [formData, setFormData] = useState({
    product_name: "",
    product_image: "",
    product_data: {
      prize: "",
      descrption: "",
      rating: "",
      is_new: false,
    },
  });

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });

      setFormData({
        product_name: "",
        product_image: "",
        product_data: {
          prize: "",
          descrption: "",
          rating: "",
          is_new: false,
        },
      });

      handleClose();
    },

    onError: (error) => {
      console.error("Create Product Failed:", error);
    },
  });

  const handleSubmit = () => {
    createMutation.mutate(formData);
  };

  {
    /*const handleSubmit = async () => {
    try {
      await createProduct(formData);

      setFormData({
        product_name: "",
        product_image: "",
        product_data: {
          prize: "",
          descrption: "",
          rating: "",
          is_new: false,
        },
      });

      refreshProducts();
      handleClose();
    } catch (error) {
      console.error("Error Creating product :", error);
    }
  };*/
  }

  return (
    <>
      <Dialog open={open} onClose={handleClose} keepMounted={false}>
        {/*<DialogTitle>Add Product</DialogTitle>*/}

        <DialogContent>
          <Stack spacing={2} mt={2}>
            <TextField
              required
              label="Product Name"
              value={formData.product_name}
              onChange={(e) =>
                setFormData({ ...formData, product_name: e.target.value })
              }
            />

            <TextField
              required
              label="Image URL"
              value={formData.product_image}
              onChange={(e) =>
                setFormData({ ...formData, product_image: e.target.value })
              }
            />

            <TextField
              required
              label="Price "
              value={formData.product_data.prize}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  product_data: {
                    ...formData.product_data,
                    prize: e.target.value,
                  },
                })
              }
            />
            <TextField
              required
              label="Description "
              value={formData.product_data.descrption}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  product_data: {
                    ...formData.product_data,
                    descrption: e.target.value,
                  },
                })
              }
            />

            <TextField
              label="Rating "
              value={formData.product_data.rating}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  product_data: {
                    ...formData.product_data,
                    rating: e.target.value,
                  },
                })
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.product_data.is_new}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      product_data: {
                        ...formData.product_data,
                        is_new: e.target.checked,
                      },
                    })
                  }
                />
              }
              label="New Product"
            />

            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Adding..." : "Add Product"}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddProduct;
