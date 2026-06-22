import { useEffect, useMemo, useState } from 'react'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import DeleteConfirmModal from './components/DeleteConfirmModal'
import { useProducts } from './hooks/useProducts'
import type { Product, ProductFormValues } from './types'

const blankFormValues: ProductFormValues = {
  title: '',
  price: '',
  description: '',
  categoryId: '',
  images: '',
}

function App() {
  const { products, categories, loading, error, addProduct, editProduct, removeProduct } = useProducts()
  const [showForm, setShowForm] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    if (!notification) return

    const timeout = window.setTimeout(() => setNotification(null), 3000)
    return () => window.clearTimeout(timeout)
  }, [notification])

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type })
  }

  const formValues = useMemo(
    () =>
      selectedProduct
        ? {
            title: selectedProduct.title,
            price: String(selectedProduct.price),
            description: selectedProduct.description,
            categoryId: String(selectedProduct.category?.id ?? selectedProduct.categoryId ?? ''),
            images: selectedProduct.images.join('\n'),
          }
        : blankFormValues,
    [selectedProduct],
  )

  const closeForm = () => {
    setSelectedProduct(null)
    setShowForm(false)
  }

  const handleCreate = () => {
    setSelectedProduct(null)
    setShowForm(true)
  }

  const handleEdit = (product: Product) => {
    setSelectedProduct(product)
    setShowForm(true)
  }

  const handleDelete = (product: Product) => {
    setProductToDelete(product)
  }

  const confirmDelete = async () => {
    if (!productToDelete) return
    try {
      await removeProduct(productToDelete.id)
      showNotification('Producto eliminado correctamente', 'success')
    } catch {
      showNotification('No se pudo eliminar el producto. Intenta nuevamente.', 'error')
    } finally {
      setProductToDelete(null)
    }
  }

  const handleSubmit = async (values: ProductFormValues) => {
    const payload = {
      title: values.title.trim(),
      price: Number(values.price),
      description: values.description.trim(),
      categoryId: Number(values.categoryId),
      images: values.images
        .split(/\r?\n/)
        .map((url) => url.trim())
        .filter(Boolean),
    }

    try {
      if (selectedProduct) {
        await editProduct(selectedProduct.id, payload)
        showNotification('Producto actualizado correctamente', 'success')
      } else {
        await addProduct(payload)
        showNotification('Producto creado correctamente', 'success')
      }
      closeForm()
    } catch {
      showNotification('No se pudo guardar el producto. Intenta nuevamente.', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {notification ? (
          <div className="fixed right-4 top-4 z-50 w-full max-w-xs rounded-3xl border border-slate-200 bg-white p-4 shadow-lg sm:right-8">
            <div
              className={`rounded-3xl border px-4 py-3 text-sm font-medium ${
                notification.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {notification.message}
            </div>
          </div>
        ) : null}
        <header className="mb-8 rounded-[32px] bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Gestor de Productos</h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">
                Crea, edita y elimina productos.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCreate}
              className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Crear producto
            </button>
          </div>
        </header>

        {error ? (
          <div className="rounded-[32px] border border-red-200 bg-red-50 p-6 text-red-700 shadow-sm">
            {error}
          </div>
        ) : null}

        <section className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Productos</h2>
                <p className="mt-2 text-sm text-slate-500">Explora la lista de productos</p>
              </div>
              <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                {loading ? 'Cargando productos…' : `${products.length} productos`}
              </div>
            </div>
          </div>

          {loading ? (
            <div className="rounded-[32px] bg-white p-12 text-center text-slate-500 shadow-sm">
              Cargando productos...
            </div>
          ) : (
            <ProductList products={products} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </section>
      </main>

      {showForm && (
        <ProductForm
          categories={categories}
          initialValues={formValues}
          onSubmit={handleSubmit}
          onClose={closeForm}
          editingProduct={selectedProduct}
        />
      )}

      {productToDelete && (
        <DeleteConfirmModal
          product={productToDelete}
          onCancel={() => setProductToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}

export default App
