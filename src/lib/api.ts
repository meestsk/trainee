// import axios from "axios";

// export const api = axios.create({
//   baseURL: "https://fakestoreapi.com",
//   headers: { "Content-Type": "application/json" },
// });

// src/lib/api.ts (อัปเดตการจัดการข้อผิดพลาด)
import axios, { AxiosError } from 'axios';
import { Product } from '@/types/product';
const API_BASE_URL = 'https://fakestoreapi.com';


export const getProductDetail = async (id: string): Promise<Product> => {
  try {
    const response = await axios.get<Product>(`${API_BASE_URL}/products/${id}`);

    if (response.status !== 200) {
        throw new Error(`API returned status code ${response.status}`);
    }

    if (!response.data || !response.data.id) {
        throw new Error('Product not found (404)'); 
    }
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
        if (error.response) {
            console.error('API Error Status:', error.response.status);
            console.error('API Raw Data:', error.response.data); 
            
            if (error.response.status === 404) {
                 throw new Error('Product not found (404)');
            }
        }
    }
    throw error; 
  }
}

export const getCategories = async (): Promise<string[]> => {
  const response = await axios.get<string[]>(`${API_BASE_URL}/products/categories`);
  return response.data;
};

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${API_BASE_URL}/products/category/${category}`);
  return response.data;
};

export const getAllProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${API_BASE_URL}/products`);
  return response.data;
};