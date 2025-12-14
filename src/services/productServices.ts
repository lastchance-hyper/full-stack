import axios from "axios";
import type Product from "../types/product";

const apiUrl = import.meta.env.VITE_API_URL

export async function getProducts(): Promise<Product[]> {
    try {
        const res = await axios.get<Product[]>(`${apiUrl}/products`)
        return res.data
    } catch (err) {
        console.error(err)
        throw err
    }
}

export async function addProduct(product: Product): Promise<Product> {
    try {
        const res = await axios.post<Product>(`${apiUrl}/products`, product)
        return res.data
    } catch (err) {
        console.error(err)
        throw err
    }
}

export async function updateProduct(product: Product, id: string): Promise<Product> {
    try {
        const res = await axios.put<Product>(`${apiUrl}/products/${id}`, product)
        return res.data
    } catch (err) {
        console.error(err)
        throw err
    }
}

export async function deleteProduct(id: string): Promise<string> {
    try {
        const res = await axios.delete<string>(`${apiUrl}/products/${id}`)
        return res.data
    } catch (err) {
        console.error(err)
        throw err
    }
}