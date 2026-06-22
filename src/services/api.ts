import axios from 'axios'
import type { Category, Product } from '../types'

const api = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
  timeout: 10000,
})

export async function fetchProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>('/products?offset=0&limit=50')
  return response.data
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await api.get<Category[]>('/categories')
  return response.data
}

export async function createProduct(payload: {
  title: string
  price: number
  description: string
  categoryId: number
  images: string[]
}): Promise<Product> {
  const response = await api.post<Product>('/products/', payload)
  return response.data
}

export async function updateProduct(
  id: number,
  payload: Partial<{
    title: string
    price: number
    description: string
    categoryId: number
    images: string[]
  }>,
): Promise<Product> {
  const response = await api.put<Product>(`/products/${id}`, payload)
  return response.data
}

export async function deleteProduct(id: number): Promise<boolean> {
  const response = await api.delete<boolean>(`/products/${id}`)
  return response.data
}
