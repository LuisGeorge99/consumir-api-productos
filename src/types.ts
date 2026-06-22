export interface Category {
  id: number
  name: string
}

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category?: Category | null
  categoryId?: number
  images: string[]
}

export interface ProductFormValues {
  title: string
  price: string
  description: string
  categoryId: string
  images: string
}
