import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getProducts = () => axios.get(`${API_URL}/products`);
export const getProductById = (id) => axios.get(`${API_URL}/products/${id}`);
export const loginUser = (data) => axios.post(`${API_URL}/login`, data);
export const addToCart = (productId, token) =>
  axios.post(
    `${API_URL}/cart/add`,
    { productId },
    { headers: { Authorization: token } },
  );

export const addProduct = (productData) =>
  axios.post(`${API_URL}/admin/add-product`, productData);
