import { useCallback, useEffect, useState } from 'react'
import {
  createProduct as apiCreateProduct,
  deleteProduct as apiDeleteProduct,
  fetchCategories,
  fetchProducts,
  updateProduct as apiUpdateProduct,
} from '../services/api'
import type { Category, Product } from '../types'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ])

      setProducts(productsResponse)
      setCategories(categoriesResponse)
    } catch (err) {
      setError('Could not load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const addProduct = useCallback(async (product: Omit<Product, 'id'>) => {
    const created = await apiCreateProduct({
      title: product.title,
      price: product.price,
      description: product.description,
      categoryId: product.categoryId ?? 1,
      images: product.images,
    })
    setProducts((current) => [created, ...current])
    return created
  }, [])

  const editProduct = useCallback(async (id: number, updates: Partial<Product>) => {
    const updated = await apiUpdateProduct(id, {
      title: updates.title,
      price: updates.price,
      description: updates.description,
      categoryId: updates.categoryId,
      images: updates.images,
    })
    setProducts((current) => current.map((item) => (item.id === id ? updated : item)))
    return updated
  }, [])

  const removeProduct = useCallback(async (id: number) => {
    await apiDeleteProduct(id)
    setProducts((current) => current.filter((product) => product.id !== id))
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  return {
    products,
    categories,
    loading,
    error,
    reload: loadData,
    addProduct,
    editProduct,
    removeProduct,
  }
}
