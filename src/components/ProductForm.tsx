import { type FormEvent, useEffect, useMemo, useState } from 'react'
import type { Category, ProductFormValues, Product } from '../types'

interface ProductFormProps {
  categories: Category[]
  initialValues: ProductFormValues
  onSubmit: (values: ProductFormValues) => Promise<void>
  onClose: () => void
  editingProduct?: Product | null
}

const initialErrors = {
  title: '',
  price: '',
  description: '',
  categoryId: '',
  images: '',
}

function ProductForm({ categories, initialValues, onSubmit, onClose, editingProduct }: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(initialValues)
  const [errors, setErrors] = useState(initialErrors)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setValues(initialValues)
  }, [initialValues])

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ value: String(category.id), label: category.name })),
    [categories],
  )

  const validate = (): boolean => {
    const nextErrors = { ...initialErrors }
    let valid = true

    if (!values.title.trim()) {
      nextErrors.title = 'El título es obligatorio.'
      valid = false
    }
    if (!values.description.trim()) {
      nextErrors.description = 'La descripción es obligatoria.'
      valid = false
    }
    if (!values.price.trim() || Number.isNaN(Number(values.price)) || Number(values.price) <= 0) {
      nextErrors.price = 'El precio debe ser un numero valido mayor a 0.'
      valid = false
    }
    if (!values.categoryId.trim()) {
      nextErrors.categoryId = 'Selecciona una categoría.'
      valid = false
    }
    if (!values.images.trim()) {
      nextErrors.images = 'Debes agregar una URL de imagen.'
      valid = false
    }

    setErrors(nextErrors)
    return valid
  }

  const handleChange = (field: keyof ProductFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      await onSubmit(values)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-2xl rounded-[32px] bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              {editingProduct ? 'Editar producto' : 'Crear producto'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Gestiona tu catalogo usando el formulario a continuación.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cerrar
          </button>
        </div>

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Titulo</span>
              <input
                type="text"
                value={values.title}
                onChange={(event) => handleChange('title', event.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Precio</span>
              <input
                type="number"
                value={values.price}
                onChange={(event) => handleChange('price', event.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {errors.price && <p className="text-sm text-red-600">{errors.price}</p>}
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Descripcion</span>
            <textarea
              value={values.description}
              onChange={(event) => handleChange('description', event.target.value)}
              rows={4}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Categoria</span>
              <select
                value={values.categoryId}
                onChange={(event) => handleChange('categoryId', event.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Selecciona categoria</option>
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.categoryId && <p className="text-sm text-red-600">{errors.categoryId}</p>}
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">URL de la imagen</span>
              <textarea
                value={values.images}
                onChange={(event) => handleChange('images', event.target.value)}
                rows={3}
                placeholder="Una URL por línea"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {errors.images && <p className="text-sm text-red-600">{errors.images}</p>}
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:w-auto"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-3xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300 sm:w-auto"
            >
              {submitting ? 'Guardando...' : editingProduct ? 'Actualizar producto' : 'Crear producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProductForm
