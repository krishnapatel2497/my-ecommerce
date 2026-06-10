import axios from "axios";

const API_URL = "https://react-trainee-api.onrender.com";
//UI ma list show thay che
export const getProducts = async () => {
    const response = await axios.get(`${API_URL}/get/products`);
    return response.data;
};
// add Product
export const createProduct = async (data) => {
    const response = await axios.post(`${API_URL}/create/product`, data);
    return response.data;
};

//update product
export const updateProduct = async (data) => {
    const response = await axios.put(`${API_URL}/update/product`, data);
    return response.data;
};

// delete product 
export const deleteProduct = async (id) => {
    console.log("API Delete ID:", id);
    const response = await axios.delete(`${API_URL}/delete/product/${id}`);
    console.log(response);
    return response.data
};

