import axios from "axios";

const BASE_URL = "https://dummyjson.com/products";

// ---- Get All Products ---- //
export async function getData() {
  try {
    const res = await axios.get(BASE_URL);
    return res.data.products || [];
  } catch (error) {
    console.error("API Error (getData):", error);
    return [];
  }
}

// ---- Get Single Product ---- //
export async function getProduct(id) {
  try {
    const res = await axios.get(`${BASE_URL}/${id}`);
    return res.data || null;
  } catch (error) {
    console.error("API Error (getProduct):", error);
    return null;
  }
}
